#!/usr/bin/env python3
"""Render a cycle plan (JSON) as one self-contained HTML document with two tabs: Plan and Decisions.

The spirit is a product-requirements document: a masthead, a sticky tab bar with an
open-decisions badge, a numbered index beside the text, a meta list with the version,
confirmed/derived/open status tags with a legend, and decision cards with an owner,
a status pill, context, an answer form and a save state.

The look comes from the host repo's design document: run `design_theme.py DESIGN.md`
and pass its output with --theme. Without a theme a neutral default is used. Layout,
type roles, tags, cards and tables follow the design document's rules for internal
pages; this file only draws them. Inline CSS only (plus the font stylesheet, which falls
back to system fonts offline), so the file is kept local or handed to the artifact adapter.

Usage:
    render_plan_html.py plan.json out.html [--theme theme.json] [--issues issues.json]

With --issues (the output of `cycle_issues.py --json`) the page is refused unless
EVERY fetched issue appears in exactly one row, no row names an unknown issue, every row
has a next step, and every decision's `unblocks` names known issues. Rows are filled from
the issue data (title, link, state, priority), so a row can be just {"id", "size", "next"}.

Plan JSON:
{
  "title": "Plan for cycle 135", "eyebrow": "Cycle plan", "subtitle": "...",
  "info": [{"label": "Status", "value": "Awaiting approval"}, {"label": "Cycle", "value": "..."}],
  "version": {"number": "2", "date": "2026-12-16", "reason": "..."},
  "versions": [{"number": "2", "date": "2026-12-16", "changes": "..."}],
  "summary": ["line", "line"],
  "days": [{"label": "Wed 16", "items": ["Day 1: suites red now"]}],
  "sections": [{"heading": "Day 1", "basis": "C", "note": "optional", "rows": [
      {"id": "DEV-4596", "size": "S", "next": "...", "decision": "D2"}]}],
  "decisions": [{"id": "D1", "title": "...", "owner": "Leo", "body": "...", "unblocks": ["PLA-577"],
      "options": [{"label": "...", "detail": "...", "recommended": true}]}],
  "unverified": ["..."], "approval": "Do you approve this plan?"
}
`basis` is C (confirmed by the user), D (derived from a rule or from confirmed work); a row
with a `decision` is shown as A (open). Every field except `title` and `sections` is optional.
"""
import html
import json
import os
import re
import shutil
import subprocess
import sys
import tempfile

DEFAULT_THEME = {
    "light": {
        "ground": "#f6f6f7", "paper": "#ffffff", "inset": "#f1f1f3", "group": "#efeff1",
        "line": "rgb(44 46 50 / 0.1)", "line-strong": "rgb(44 46 50 / 0.17)",
        "ink": "#1b1d21", "ink-secondary": "#3d4350", "ink-tertiary": "#5d6575",
        "accent": "#154fc3", "accent-ink": "#0f3a8f", "info-surface": "#f3f6fd", "info-tint": "#e3eafa",
        "success": "#016f37", "success-tint": "#def4e3", "warning": "#974c00", "warning-tint": "#ffebdf",
        "error": "#b72826", "error-tint": "#fff0ee",
    },
    "dark": {},
    "type": {
        "title-1": {"size": "2rem", "line": "2.25rem", "weight": "600", "tracking": "-0.025em"},
        "title-page": {"size": "1.5rem", "line": "1.75rem", "weight": "600", "tracking": "-0.025em"},
        "title-2": {"size": "1.25rem", "line": "1.5rem", "weight": "600", "tracking": "-0.02em"},
        "title-3": {"size": "1rem", "line": "1.25rem", "weight": "600", "tracking": "-0.01em"},
        "body-lg": {"size": "1rem", "line": "1.5rem", "weight": "400", "tracking": "normal"},
        "body": {"size": "0.875rem", "line": "1.25rem", "weight": "400", "tracking": "normal"},
        "label-sm": {"size": "0.8125rem", "line": "1.125rem", "weight": "500", "tracking": "normal"},
        "caption": {"size": "0.75rem", "line": "1rem", "weight": "400", "tracking": "normal"},
        "overline": {"size": "0.75rem", "line": "1rem", "weight": "500", "tracking": "normal"},
        "tag": {"size": "0.75rem", "line": "1rem", "weight": "500", "tracking": "normal"},
        "mono": {"size": "0.8125rem", "line": "1.125rem", "weight": "400", "tracking": "normal"},
    },
    "radius": {"card": "12px", "badge": "6px", "control": "8px"},
    "spacing": {"section": "48px"},
}

# Required by the artifact server right after <title>: what the page is, how it looks, other names. No names or personal data.
SEARCH = (
    "A cycle plan written like a product requirements document, with two tabs. The Plan tab has an index, a meta list, numbered sections and one table per section "
    "listing every open tracker issue with its status tags and next step. The Decisions tab holds decision cards with options and a recommendation that the reader answers and saves. "
    "Light and dark, with a sticky tab bar. Also known as a sprint plan, an iteration plan or a decision log."
)

CSS = """
:root{@light@}
@media (prefers-color-scheme:dark){:root{@dark@}}
*{box-sizing:border-box}
html{scroll-behavior:smooth;scroll-padding-top:64px}
body{margin:0;background:var(--ground);color:var(--ink);font-family:Inter,InterVariable,system-ui,sans-serif;@t-body@}
a{color:var(--accent);text-decoration:none}a:hover{text-decoration:underline}
.mono{font-family:"Geist Mono",ui-monospace,Menlo,monospace;@t-mono@}
.in{max-width:1080px;margin:0 auto;padding:0 24px}
.masthead{padding:32px 0 20px}
.overline{color:var(--ink-tertiary);text-transform:uppercase;@t-overline@}
h1{margin:4px 0 8px;@t-title-1@;font-feature-settings:"cv01","cv02","cv03","cv04","cv09","ss03"}
h2{margin:0;@t-title-page@;font-feature-settings:"cv01","cv02","cv03","cv04","cv09","ss03"}
h2 .n{color:var(--ink-tertiary);font-weight:500;margin-right:12px}
h3{margin:0;@t-title-2@}
.lead,.note{color:var(--ink-secondary);@t-body-lg@;margin:0}
.tabs{position:sticky;top:0;z-index:5;background:var(--ground);border-bottom:1px solid var(--line)}
.tabs nav{max-width:1080px;margin:0 auto;padding:0 24px;display:flex;gap:24px}
.tabs a{display:inline-flex;gap:8px;align-items:center;padding:12px 0 10px;border-bottom:2px solid transparent;color:var(--ink-tertiary);@t-label@}
.tabs a[aria-selected=true]{color:var(--accent);border-bottom-color:var(--accent)}
.tabs a:hover{text-decoration:none;color:var(--ink)}
.badge{background:var(--warning-tint);color:var(--warning);border-radius:999px;padding:0 8px;@t-tag@}
.view{padding:32px 24px 96px;display:grid;grid-template-columns:minmax(0,768px);justify-content:center;gap:24px 48px}
.view[hidden]{display:none}
.rail{@t-caption@}
.rail{order:-1}
.rail summary{cursor:pointer;color:var(--ink-tertiary);list-style:none;display:flex;align-items:center;gap:6px;padding:4px 0}
.rail summary::-webkit-details-marker{display:none}
.rail summary::before{content:"\25B8";font-size:10px}
.rail[open] summary::before{content:"\25BE"}
.rail summary:hover{color:var(--ink)}
.rail ol{margin-top:8px!important}
.rail ol{list-style:none;margin:0;padding:0;display:flex;flex-wrap:wrap;gap:4px 8px}
.rail a{display:block;padding:2px 8px;border:1px solid var(--line);border-radius:@r-badge@;color:var(--ink-tertiary)}
.rail a:hover{color:var(--ink);text-decoration:none}
@media (min-width:1280px){.view{grid-template-columns:minmax(0,768px) 200px}.rail{order:0;position:sticky;top:64px;align-self:start}.rail ol{display:grid;gap:0}.rail a{border:0;padding:4px 0}}
.col{min-width:0}.col>*+*{margin-top:16px}.col>section{margin-top:@section@}.col>section:first-child{margin-top:0}
.meta{margin:0;color:var(--ink-tertiary);@t-caption@}.meta div{display:flex;gap:12px;padding:2px 0}.meta dt{width:96px;margin:0;color:var(--ink-secondary);font-weight:500}.meta dd{margin:0;color:var(--ink-secondary)}
.legend{display:flex;flex-wrap:wrap;gap:8px 16px;color:var(--ink-tertiary);@t-caption@}
.card{background:var(--paper);border:1px solid var(--line);border-radius:@r-card@;overflow:hidden}
.card.pad{padding:24px}
.summary p{margin:0;color:var(--ink-secondary);@t-body-lg@}.summary p+p{margin-top:8px}
.scroll{overflow-x:auto}
table{width:100%;border-collapse:collapse;@t-body@}
th{text-align:left;color:var(--ink-tertiary);@t-label-sm@;padding:10px 16px;border-bottom:1px solid var(--line-strong);white-space:nowrap}
td{padding:8px 16px;border-bottom:1px solid var(--line);vertical-align:top}
tr:last-child td{border-bottom:0}
td.id{white-space:nowrap}
.tag{display:inline-block;border:1px solid var(--line-strong);border-radius:@r-badge@;padding:0 6px;margin:0 4px 2px 0;background:var(--paper);color:var(--ink-secondary);@t-tag@;white-space:nowrap}
.tag.info{background:var(--info-tint);border-color:transparent;color:var(--accent-ink)}
.tag.warn{background:var(--warning-tint);border-color:transparent;color:var(--warning)}
.tag.ok{background:var(--success-tint);border-color:transparent;color:var(--success)}
.callout{background:var(--info-surface);border-radius:@r-card@;padding:16px;color:var(--ink-secondary)}
.callout strong{color:var(--ink);display:block;margin-bottom:4px}
ul.plain{margin:0;padding-left:20px;color:var(--ink-secondary)}
.days{display:grid;grid-template-columns:repeat(5,minmax(0,1fr))}
.days>div{padding:12px 16px;border-left:1px solid var(--line)}.days>div:first-child{border-left:0}
.days b{display:block;color:var(--ink);@t-label-sm@}
.days ul{margin:4px 0 0;padding-left:16px;color:var(--ink-secondary);@t-caption@}
@media (max-width:640px){.days{grid-template-columns:1fr}.days>div{border-left:0;border-top:1px solid var(--line)}.days>div:first-child{border-top:0}}
.subtabs{display:flex;gap:16px;border-bottom:1px solid var(--line)}
.subtabs button{background:none;border:0;border-bottom:2px solid transparent;border-radius:0;height:auto;padding:8px 0;color:var(--ink-tertiary);margin-bottom:-1px}
.subtabs button[aria-selected=true]{color:var(--accent);border-bottom-color:var(--accent)}
.dec{overflow:visible}
.dec>header{display:grid;grid-template-columns:auto minmax(0,1fr) auto;gap:4px 12px;align-items:start;padding:16px 24px 0}
.dec .did{grid-row:span 2}
.dec .owner{grid-column:2;color:var(--ink-tertiary);@t-caption@}
.dec .pill{grid-row:1;grid-column:3}
.dec .ctx{padding:8px 24px 0;color:var(--ink-secondary)}
.dec .ctx p{margin:0}
.unblocks{display:flex;flex-wrap:wrap;gap:4px;align-items:center;padding:12px 24px 0;color:var(--ink-tertiary);@t-caption@}
.dec form{padding:12px 24px 24px;display:grid;gap:12px}
.opt{display:flex;gap:12px;align-items:flex-start;padding:12px;border:1px solid var(--line-strong);border-radius:@r-control@;cursor:pointer}
.opt:has(input:checked){border-color:var(--accent);background:var(--info-surface)}
.opt input{margin-top:3px;accent-color:var(--accent)}
.opt b{font-weight:500;color:var(--ink)}.opt span.d{display:block;color:var(--ink-secondary)}
textarea{font:inherit;@t-body@;width:100%;min-height:64px;resize:vertical;padding:8px 12px;border:1px solid var(--line-strong);border-radius:@r-control@;background:var(--paper);color:var(--ink)}
textarea:focus-visible,button:focus-visible,.opt:focus-within{outline:2px solid var(--accent);outline-offset:2px}
.actions{display:flex;gap:8px;flex-wrap:wrap;align-items:center}
.saved{color:var(--ink-tertiary);@t-caption@}.err{color:var(--error);@t-caption@}
button{font:inherit;@t-label@;border-radius:@r-control@;height:36px;padding:0 14px;cursor:pointer}
button.primary{background:var(--accent);color:#fff;border:1px solid var(--accent)}
button.outline{background:var(--paper);color:var(--ink);border:1px solid var(--line-strong)}
pre#answers{margin:12px 0 0;white-space:pre-wrap;background:var(--inset);border-radius:@r-control@;padding:12px;color:var(--ink-secondary);@t-body@}
pre#answers[hidden]{display:none}
.empty{color:var(--ink-tertiary);padding:24px 0}
.foot{color:var(--ink-tertiary);@t-caption@}
@media (prefers-reduced-motion:reduce){html{scroll-behavior:auto}}
@media print{body{background:#fff;color:#000}.tabs,.rail,.actions,#answers,.subtabs,form{display:none!important}.view[hidden]{display:grid!important}.view+.view{break-before:page}.card,tr{break-inside:avoid}}
"""

JS = """
(function(){
  var views=['plan','decisions'],key='plan-decisions:'+document.title,state={},filter='open';
  try{state=JSON.parse(localStorage.getItem(key)||'{}');}catch(e){}
  function persist(){try{localStorage.setItem(key,JSON.stringify(state));}catch(e){}}
  function show(){
    var h=(location.hash||'#plan').slice(1);if(views.indexOf(h)<0)h='plan';
    views.forEach(function(v){
      var el=document.getElementById('view-'+v);if(el)el.hidden=(v!==h);
      var t=document.querySelector('[data-tab="'+v+'"]');if(t)t.setAttribute('aria-selected',v===h?'true':'false');
    });
  }
  window.addEventListener('hashchange',show);show();
  var cards=Array.prototype.slice.call(document.querySelectorAll('.dec'));
  function paint(){
    var open=0,done=0;
    cards.forEach(function(c){
      var s=state[c.dataset.id]||{},saved=!!s.saved;
      if(saved)done++;else open++;
      var pill=c.querySelector('.pill');pill.textContent=saved?'Decided':'Open';pill.className='pill tag '+(saved?'ok':'warn');
      c.hidden=(filter==='open')===saved;
      var note=c.querySelector('textarea');
      var sv=c.querySelector('.saved');sv.textContent=saved?'Saved in this browser':'';
    });
    var b=document.getElementById('badge-open');b.textContent=open;b.hidden=open===0;
    document.getElementById('n-open').textContent=open;document.getElementById('n-done').textContent=done;
    var e=document.getElementById('empty');e.hidden=!(cards.length&&cards.every(function(c){return c.hidden;}));
  }
  cards.forEach(function(c){
    var id=c.dataset.id,s=state[id]||{};
    c.querySelectorAll('input[type=radio]').forEach(function(i){
      if(s.choice===i.value)i.checked=true;
      i.addEventListener('change',function(){state[id]=state[id]||{};state[id].choice=i.value;state[id].label=i.dataset.label;persist();});
    });
    var ta=c.querySelector('textarea');if(s.note)ta.value=s.note;
    ta.addEventListener('input',function(){state[id]=state[id]||{};state[id].note=ta.value;persist();});
    c.querySelector('.save').addEventListener('click',function(){
      var err=c.querySelector('.err');
      if(!(state[id]&&state[id].choice!==undefined)){err.textContent='Choose an option first.';return;}
      err.textContent='';state[id].saved=true;persist();paint();
    });
    c.querySelector('.reopen').addEventListener('click',function(){state[id]=state[id]||{};state[id].saved=false;persist();paint();});
  });
  document.querySelectorAll('.subtabs button').forEach(function(b){
    b.addEventListener('click',function(){
      filter=b.dataset.filter;
      document.querySelectorAll('.subtabs button').forEach(function(x){x.setAttribute('aria-selected',x===b?'true':'false');});
      paint();
    });
  });
  document.querySelectorAll('[data-go]').forEach(function(a){
    a.addEventListener('click',function(){
      var id=a.dataset.go;setTimeout(function(){
        var c=document.getElementById(id);
        if(c){if(c.hidden){filter='open';var s=state[id]||{};if(s.saved)filter='done';
          document.querySelectorAll('.subtabs button').forEach(function(x){x.setAttribute('aria-selected',x.dataset.filter===filter?'true':'false');});paint();}
          c.scrollIntoView();}
      },0);
    });
  });
  function answers(){
    return cards.map(function(c){
      var s=state[c.dataset.id]||{};
      return c.dataset.id+' '+c.dataset.title+': '+(s.label||'undecided')+(s.saved?'':' (not saved)')+(s.note?' - '+s.note:'');
    }).join('\\n');
  }
  var copy=document.getElementById('copy'),clear=document.getElementById('clear'),out=document.getElementById('answers');
  if(copy)copy.addEventListener('click',function(){
    var text=answers();out.textContent=text;out.hidden=false;
    try{navigator.clipboard.writeText(text).then(function(){copy.textContent='Copied';},function(){});}catch(e){}
  });
  if(clear)clear.addEventListener('click',function(){
    state={};persist();
    cards.forEach(function(c){c.querySelectorAll('input').forEach(function(i){i.checked=false;});c.querySelector('textarea').value='';});
    out.hidden=true;paint();
  });
  paint();
})();
"""


def esc(value):
    return html.escape(str(value if value is not None else ""))


def merged_theme(theme):
    out = json.loads(json.dumps(DEFAULT_THEME))
    for part in ("light", "dark", "type", "radius", "spacing"):
        if isinstance(theme.get(part), dict):
            out[part].update(theme[part])
    return out


def build_css(theme):
    def vars_of(roles):
        return ";".join(f"--{name}:{value}" for name, value in roles.items())

    light = vars_of(theme["light"])
    dark = vars_of(theme["dark"]) if theme["dark"] else ""
    css = CSS.replace("@light@", light).replace("@dark@", dark)

    def role(name):
        spec = theme["type"].get(name) or DEFAULT_THEME["type"][name]
        return (f"font-size:{spec['size']};line-height:{spec['line']};"
                f"font-weight:{spec['weight']};letter-spacing:{spec['tracking']}")

    for name in DEFAULT_THEME["type"]:
        css = css.replace(f"@t-{name}@", role(name))
    css = css.replace("@t-label@", role("label-sm"))
    css = css.replace("@r-card@", theme["radius"]["card"]).replace("@r-badge@", theme["radius"]["badge"])
    css = css.replace("@r-control@", theme["radius"]["control"]).replace("@section@", theme["spacing"]["section"])
    return css


def basis_tag(row, section):
    """C confirmed by the user, D derived from a rule or confirmed work, A open (waits on a decision)."""
    if row.get("decision"):
        return f'<a class="tag warn" href="#decisions" data-go="{esc(row["decision"])}">A · {esc(row["decision"])}</a>'
    if section.get("basis", "D") == "C":
        return '<span class="tag ok">C</span>'
    return '<span class="tag info">D</span>'


def tags(row):
    out = []
    state = row.get("state")
    if state:
        out.append(f'<span class="tag {"info" if state == "In Progress" else ""}">{esc(state)}</span>')
    priority = row.get("priority")
    if priority and priority != "No priority":
        out.append(f'<span class="tag {"warn" if priority in ("Urgent", "High") else ""}">{esc(priority)}</span>')
    if row.get("size"):
        out.append(f'<span class="tag">{esc(row["size"])}</span>')
    return "".join(out)


def row_html(row, section):
    ident = esc(row["id"])
    cell = f'<a class="mono" href="{esc(row["url"])}">{ident}</a>' if row.get("url") else f'<span class="mono">{ident}</span>'
    return (f'<tr><td class="id">{cell}</td><td>{esc(row.get("title"))}</td><td>{tags(row)}</td>'
            f'<td>{basis_tag(row, section)}</td><td>{esc(row.get("next", ""))}</td></tr>')


def slug(text):
    return re.sub(r"[^a-z0-9]+", "-", text.lower()).strip("-") or "section"


def section_id(index, section):
    return f's{index + 1}-{slug(section.get("heading", ""))}'


def section_html(section, index):
    out = [f'<section id="{section_id(index, section)}"><h2><span class="n">{index + 1}</span>{esc(section.get("heading"))}</h2>']
    if section.get("note"):
        out.append(f'<p class="note" style="margin-top:8px">{esc(section["note"])}</p>')
    rows = section.get("rows", [])
    if rows:
        out.append('<div class="card scroll" style="margin-top:16px"><table><thead><tr>'
                   "<th>Issue</th><th>Title</th><th>Status</th><th>Basis</th><th>Next step</th></tr></thead><tbody>"
                   + "".join(row_html(r, section) for r in rows) + "</tbody></table></div>")
    out.append("</section>")
    return "".join(out)


def decision_html(decision, known):
    did = esc(decision["id"])
    unblocks = "".join(
        f'<a class="tag mono" href="{esc(known[i]["url"])}">{esc(i)}</a>' if i in known else f'<span class="tag mono">{esc(i)}</span>'
        for i in decision.get("unblocks", [])
    )
    options = []
    for n, opt in enumerate(decision.get("options", [])):
        rec = ' <span class="tag ok">Recommended</span>' if opt.get("recommended") else ""
        options.append(
            f'<label class="opt"><input type="radio" name="{did}" value="{n}" data-label="{esc(opt["label"])}">'
            f'<span><b>{esc(opt["label"])}</b>{rec}<span class="d">{esc(opt.get("detail", ""))}</span></span></label>'
        )
    return (f'<article id="{did}" class="card dec" data-id="{did}" data-title="{esc(decision.get("title"))}">'
            f'<header><span class="tag mono did">{did}</span><h3>{esc(decision.get("title"))}</h3>'
            f'<span class="pill tag warn">Open</span>'
            f'<span class="owner">Decides: {esc(decision.get("owner", "you"))}</span></header>'
            f'<div class="ctx"><p>{esc(decision.get("body", ""))}</p></div>'
            f'<div class="unblocks">Unblocks {unblocks}</div>'
            f'<form onsubmit="return false">{"".join(options)}'
            f'<textarea aria-label="Note for {did}" placeholder="Optional note"></textarea>'
            f'<div class="actions"><button class="primary save" type="button">Save</button>'
            f'<button class="outline reopen" type="button">Reopen</button>'
            f'<span class="saved"></span><span class="err"></span></div></form></article>')


def check_coverage(plan, issues):
    known = {i["id"]: i for i in issues}
    problems, seen = [], {}
    for section in plan.get("sections", []):
        for row in section.get("rows", []):
            ident = row.get("id")
            if not ident or ident not in known:
                problems.append(f"row {ident!r} in '{section.get('heading')}' is not a fetched issue (no grouped or free-text rows)")
                continue
            if ident in seen:
                problems.append(f"{ident} appears twice ('{seen[ident]}' and '{section.get('heading')}')")
            seen[ident] = section.get("heading")
            row.setdefault("title", known[ident]["title"])
            row.setdefault("url", known[ident]["url"])
            row.setdefault("state", known[ident]["state"])
            row.setdefault("priority", known[ident]["priority_label"])
            if not row.get("next"):
                problems.append(f"{ident} has no next step")
    missing = [i for i in known if i not in seen]
    if missing:
        problems.append(f"{len(missing)} fetched issues are not planned: {', '.join(missing)}")
    for decision in plan.get("decisions", []):
        for ident in decision.get("unblocks", []):
            if ident not in known:
                problems.append(f"decision {decision.get('id')} unblocks unknown issue {ident}")
    return known, problems


def render(plan, theme, known):
    title = esc(plan.get("title", "Plan"))
    decisions = plan.get("decisions", [])
    sections = plan.get("sections", [])
    version = plan.get("version") or {}

    info = []
    if version:
        info.append(("Version", f'<span class="mono">{esc(version.get("number", "1"))}</span> · {esc(version.get("date", ""))} · {esc(version.get("reason", ""))}'))
    info += [(esc(i.get("label")), esc(i.get("value"))) for i in plan.get("info", [])]
    meta = '<dl class="meta">' + "".join(f"<div><dt>{k}</dt><dd>{v}</dd></div>" for k, v in info) + "</dl>" if info else ""
    legend = ('<div class="legend" aria-label="Legend">'
              '<span><span class="tag ok">C</span> Confirmed: you approved it</span>'
              '<span><span class="tag info">D</span> Derived: follows from a rule or from confirmed work</span>'
              '<span><span class="tag warn">A</span> Open: waits for a decision in the Decisions tab</span></div>')

    masthead = (f'<div class="masthead"><div class="in"><div class="overline">{esc(plan.get("eyebrow", "Cycle plan"))}</div>'
                f'<h1>{title}</h1>' + (f'<p class="lead">{esc(plan["subtitle"])}</p>' if plan.get("subtitle") else "") + "</div></div>")
    tabs = ('<header class="tabs"><nav>'
            '<a href="#plan" data-tab="plan">Plan</a>'
            f'<a href="#decisions" data-tab="decisions">Decisions<span class="badge" id="badge-open">{len(decisions)}</span></a></nav></header>')

    rail_items = [('info', "Overview")] + [(section_id(i, s), f"{i + 1} · {s.get('heading')}") for i, s in enumerate(sections)]
    if plan.get("unverified"):
        rail_items.append(("unverified", "Unverified"))
    if plan.get("versions"):
        rail_items.append(("versions", "Versions"))
    rail_plan = ('<details class="rail" aria-label="Index"><summary>Index</summary><ol>'
                 + "".join(f'<li><a href="#{esc(h)}" data-local>{esc(t)}</a></li>' for h, t in rail_items) + "</ol></details>")

    col = ['<section id="info">' + meta + legend + "</section>"]
    if plan.get("summary"):
        col.append('<div class="card pad summary">' + "".join(f"<p>{esc(x)}</p>" for x in plan["summary"]) + "</div>")
    if plan.get("days"):
        col.append('<div class="card"><div class="days">' + "".join(
            f'<div><b>{esc(d.get("label"))}</b><ul>' + "".join(f"<li>{esc(i)}</li>" for i in d.get("items", [])) + "</ul></div>"
            for d in plan["days"]) + "</div></div>")
    col += [section_html(sec, i) for i, sec in enumerate(sections)]
    if plan.get("unverified"):
        col.append('<section id="unverified"><h2>Unverified</h2><ul class="plain" style="margin-top:12px">'
                   + "".join(f"<li>{esc(u)}</li>" for u in plan["unverified"]) + "</ul></section>")
    if plan.get("approval"):
        col.append(f'<div class="callout"><strong>{esc(plan["approval"])}</strong>'
                   "Nothing has been implemented or changed in the tracker. Work starts only after you approve.</div>")
    if plan.get("versions"):
        col.append('<section id="versions"><h2>Versions</h2><div class="card scroll" style="margin-top:16px"><table><thead><tr>'
                   "<th>Version</th><th>Date</th><th>Changes</th></tr></thead><tbody>"
                   + "".join(f'<tr><td><span class="mono">{esc(v.get("number"))}</span></td><td>{esc(v.get("date"))}</td><td>{esc(v.get("changes"))}</td></tr>'
                             for v in plan["versions"]) + "</tbody></table></div></section>")
    col.append('<p class="foot">Generated by leo-use-case-plan-my-cycle. Read-only plan.</p>')

    rail_dec = ('<details class="rail" aria-label="Decisions"><summary>Decisions</summary><ol>'
                + "".join(f'<li><a href="#decisions" data-go="{esc(d["id"])}">{esc(d["id"])} · {esc(d.get("title"))}</a></li>' for d in decisions)
                + "</ol></details>")
    dec_col = ['<section><h2>What you need to decide</h2><p class="note" style="margin-top:8px">'
               "Each choice unblocks the issues listed under it. A recommendation is marked; the decision is yours. "
               "Saving keeps your answer in this browser only: use Copy answers to send them back.</p></section>",
               '<div class="card pad"><div class="actions"><button id="copy" class="primary" type="button">Copy answers</button>'
               '<button id="clear" class="outline" type="button">Clear all</button></div><pre id="answers" hidden></pre></div>',
               '<div class="subtabs" role="tablist"><button type="button" role="tab" data-filter="open" aria-selected="true">Open '
               '<span id="n-open">0</span></button><button type="button" role="tab" data-filter="done" aria-selected="false">Decided '
               '<span id="n-done">0</span></button></div>']
    dec_col += [decision_html(d, known) for d in decisions]
    dec_col.append('<p id="empty" class="empty" hidden>Nothing in this list.</p>')
    if not decisions:
        dec_col.append('<div class="callout"><strong>No decision is blocking an issue.</strong>Every open issue can start as planned.</div>')

    body = (f'{masthead}{tabs}'
            f'<main id="view-plan" class="view"><div class="col">{"".join(col)}</div>{rail_plan}</main>'
            f'<main id="view-decisions" class="view" hidden><div class="col">{"".join(dec_col)}</div>{rail_dec}</main>')
    fonts = ('<link rel="stylesheet" href="https://fonts.googleapis.com/css2?'
             'family=Inter:wght@400;500;600&family=Geist+Mono&display=swap">')
    return ('<!DOCTYPE html>\n<html lang="en"><head><meta charset="utf-8">'
            '<meta name="viewport" content="width=device-width,initial-scale=1">'
            f'<title>{title}</title><meta name="claude:search" content="{esc(plan.get("search", SEARCH))}">'
            f"{fonts}<style>{build_css(theme)}</style></head><body>{body}<script>{JS}</script></body></html>\n")


def script_error(page):
    """Syntax-check the page's inline script with Node when it is installed; return the error text or ''."""
    node = shutil.which("node")
    match = re.search(r"<script>(.*)</script>", page, re.S)
    if not node or not match:
        return ""
    with tempfile.NamedTemporaryFile("w", suffix=".js", delete=False, encoding="utf-8") as handle:
        handle.write(match.group(1))
    try:
        result = subprocess.run([node, "--check", handle.name], capture_output=True, text=True)
    finally:
        os.unlink(handle.name)
    return result.stderr.strip() if result.returncode else ""


def main(argv):
    args, options = [], {}
    it = iter(argv)
    for a in it:
        if a in ("--theme", "--issues"):
            options[a] = next(it, None)
        else:
            args.append(a)
    if len(args) != 2 or None in options.values():
        print(__doc__, file=sys.stderr)
        return 2
    source, target = args
    plan = json.load(sys.stdin if source == "-" else open(source, encoding="utf-8"))
    if "title" not in plan or "sections" not in plan:
        print("plan JSON needs `title` and `sections`", file=sys.stderr)
        return 2
    theme = merged_theme(json.load(open(options["--theme"], encoding="utf-8")) if "--theme" in options else {})
    known = {}
    if "--issues" in options:
        issues = json.load(open(options["--issues"], encoding="utf-8"))
        known, problems = check_coverage(plan, issues)
        if problems:
            print("Plan refused, fix these first:", file=sys.stderr)
            for p in problems:
                print(" -", p, file=sys.stderr)
            return 1
    page = render(plan, theme, known)
    error = script_error(page)
    if error:
        print("Page refused: its script does not parse:\n" + error, file=sys.stderr)
        return 1
    with open(target, "w", encoding="utf-8") as out:
        out.write(page)
    print(target)
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
