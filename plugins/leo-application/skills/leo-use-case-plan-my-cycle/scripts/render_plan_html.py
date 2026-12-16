#!/usr/bin/env python3
"""Render a cycle plan (JSON) as one self-contained HTML page with two tabs: Plan and Decisions.

The look comes from the host repo's design document: run `design_theme.py DESIGN.md`
and pass its output with --theme. Without a theme, a neutral default is used.
The layout follows the common "internal document" pattern: one 768 px column, an
index rail from 1280 px, sticky tabs, one card per table, compact rows, status tags,
light and dark, print rules. Inline CSS only (plus the font stylesheet, which falls
back to system fonts offline), so the file is kept local or handed to the artifact adapter.

Usage:
    render_plan_html.py plan.json out.html [--theme theme.json] [--issues issues.json]

With --issues (the output of `cycle_issues.py --json`) the page is refused unless
EVERY fetched issue appears in exactly one row, no row names an unknown issue, and
every decision's `unblocks` names known issues. Rows are filled from the issue data
(title, link, state, priority), so a row can be just {"id", "size", "next"}.

Plan JSON:
{
  "title": "Plan for cycle 135", "eyebrow": "Cycle plan", "subtitle": "...",
  "version": {"number": "1", "date": "2026-12-16", "reason": "first plan"},
  "summary": ["line", "line"],
  "sections": [{"heading": "Day 1", "note": "optional", "rows": [
      {"id": "DEV-4596", "size": "S", "next": "...", "decision": "D2"}]}],
  "decisions": [{"id": "D1", "title": "...", "body": "...", "unblocks": ["PLA-577"],
      "options": [{"label": "...", "detail": "...", "recommended": true}]}],
  "unverified": ["..."], "approval": "Do you approve this plan?"
}
"""
import html
import json
import re
import sys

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
    "A sprint or cycle plan with two tabs. The Plan tab lists every open tracker issue of one cycle in ranked sections, "
    "one table per section with the issue key, title, status tags and next step. "
    "The Decisions tab lists the choices the reader must make to unblock issues, each with options and a recommendation. "
    "Also known as an iteration plan, a sprint plan or a decision log."
)

CSS = """
:root{@light@}
@media (prefers-color-scheme:dark){:root{@dark@}}
*{box-sizing:border-box}
html{scroll-behavior:smooth}
body{margin:0;background:var(--ground);color:var(--ink);font-family:Inter,InterVariable,system-ui,sans-serif;@t-body@}
a{color:var(--accent);text-decoration:none}a:hover{text-decoration:underline}
.mono{font-family:"Geist Mono",ui-monospace,Menlo,monospace;@t-mono@}
.tabs{position:sticky;top:0;z-index:5;background:var(--ground);border-bottom:1px solid var(--line)}
.tabs nav{max-width:1080px;margin:0 auto;padding:0 24px;display:flex;gap:24px}
.tabs a{display:block;padding:12px 0 10px;border-bottom:2px solid transparent;color:var(--ink-tertiary);@t-label@}
.tabs a[aria-selected=true]{color:var(--accent);border-bottom-color:var(--accent)}
.tabs a:hover{text-decoration:none;color:var(--ink)}
.count{margin-left:6px;color:var(--ink-tertiary)}
.view{padding:32px 24px 96px;display:grid;grid-template-columns:minmax(0,768px);justify-content:center;gap:0 48px}
.view[hidden]{display:none}
.rail{grid-row:1;margin-bottom:24px;display:flex;flex-wrap:wrap;gap:4px 16px;@t-caption@}
.rail a{color:var(--ink-tertiary)}
@media (min-width:1280px){.view{grid-template-columns:minmax(0,768px) 200px}.rail{grid-column:2;display:block;position:sticky;top:64px;align-self:start}.rail a{display:block;padding:4px 0}.col{grid-column:1;grid-row:1}}
.col>*+*{margin-top:16px}.col>section{margin-top:@section@}
.overline{color:var(--ink-tertiary);text-transform:uppercase;@t-overline@}
h1{margin:4px 0 0;@t-title-1@;font-feature-settings:"cv01","cv02","cv03","cv04","cv09","ss03"}
h2{margin:0;@t-title-page@;font-feature-settings:"cv01","cv02","cv03","cv04","cv09","ss03"}
h3{margin:0;@t-title-2@}
.lead,.note{color:var(--ink-secondary);@t-body-lg@;margin:0}
.meta{color:var(--ink-tertiary);@t-caption@}.meta div{display:flex;gap:12px;padding:2px 0}.meta dt{width:84px;margin:0}.meta dd{margin:0;color:var(--ink-secondary)}
.card{background:var(--paper);border:1px solid var(--line);border-radius:@r-card@;overflow:hidden}
.card.pad{padding:24px}
.summary p{margin:0}.summary p+p{margin-top:8px;}
.scroll{overflow-x:auto}
table{width:100%;border-collapse:collapse;@t-body@}
th{text-align:left;color:var(--ink-tertiary);@t-label-sm@;padding:10px 16px;border-bottom:1px solid var(--line-strong);white-space:nowrap}
td{padding:8px 16px;border-bottom:1px solid var(--line);vertical-align:top;min-height:40px}
tr:last-child td{border-bottom:0}
td.id{white-space:nowrap}
.tag{display:inline-block;border:1px solid var(--line-strong);border-radius:@r-badge@;padding:0 6px;margin:0 4px 2px 0;background:var(--paper);color:var(--ink-secondary);@t-tag@;white-space:nowrap}
.tag.info{background:var(--info-tint);border-color:transparent;color:var(--accent-ink)}
.tag.warn{background:var(--warning-tint);border-color:transparent;color:var(--warning)}
.tag.ok{background:var(--success-tint);border-color:transparent;color:var(--success)}
.callout{background:var(--info-surface);border-radius:@r-card@;padding:16px;color:var(--ink-secondary)}
.callout strong{color:var(--ink);display:block;margin-bottom:4px}
ul.plain{margin:0;padding-left:20px;color:var(--ink-secondary)}
.decision{padding:24px}.decision>*+*{margin-top:12px}
.unblocks{display:flex;flex-wrap:wrap;gap:4px;align-items:center;color:var(--ink-tertiary);@t-caption@}
.opt{display:flex;gap:12px;align-items:flex-start;padding:12px;border:1px solid var(--line-strong);border-radius:@r-control@;cursor:pointer}
.opt:has(input:checked){border-color:var(--accent);background:var(--info-surface)}
.opt input{margin-top:3px;accent-color:var(--accent)}
.opt b{font-weight:500;color:var(--ink)}.opt span.d{display:block;color:var(--ink-secondary)}
.actions{display:flex;gap:8px;flex-wrap:wrap}
button{font:inherit;@t-label@;border-radius:@r-control@;height:36px;padding:0 14px;cursor:pointer}
button.primary{background:var(--accent);color:#fff;border:1px solid var(--accent)}
button.outline{background:var(--paper);color:var(--ink);border:1px solid var(--line-strong)}
pre#answers{margin:0;white-space:pre-wrap;background:var(--inset);border-radius:@r-control@;padding:12px;color:var(--ink-secondary)}
pre#answers[hidden]{display:none}
.foot{color:var(--ink-tertiary);@t-caption@}
@media print{body{background:#fff;color:#000}.tabs,.rail,.actions,#answers{display:none!important}.view[hidden]{display:grid!important}.view+.view{break-before:page}.card,tr{break-inside:avoid}}
"""

JS = """
(function(){
  var views=['plan','decisions'],key='plan-decisions:'+document.title;
  function show(){
    var h=(location.hash||'#plan').slice(1);if(views.indexOf(h)<0)h='plan';
    views.forEach(function(v){
      var el=document.getElementById('view-'+v);if(el)el.hidden=(v!==h);
      var t=document.querySelector('[data-tab="'+v+'"]');if(t)t.setAttribute('aria-selected',v===h?'true':'false');
    });
  }
  window.addEventListener('hashchange',show);show();
  var saved={};try{saved=JSON.parse(localStorage.getItem(key)||'{}');}catch(e){}
  document.querySelectorAll('.opt input').forEach(function(i){
    if(saved[i.name]===i.value)i.checked=true;
    i.addEventListener('change',function(){saved[i.name]=i.value;try{localStorage.setItem(key,JSON.stringify(saved));}catch(e){}});
  });
  function answers(){
    return Array.prototype.map.call(document.querySelectorAll('.decision'),function(d){
      var c=d.querySelector('input:checked');
      return d.getAttribute('data-id')+' '+d.getAttribute('data-title')+': '+(c?c.getAttribute('data-label'):'undecided');
    }).join('\\n');
  }
  var copy=document.getElementById('copy'),clear=document.getElementById('clear'),out=document.getElementById('answers');
  if(copy)copy.addEventListener('click',function(){
    var text=answers();out.textContent=text;out.hidden=false;
    try{navigator.clipboard.writeText(text).then(function(){copy.textContent='Copied';},function(){copy.textContent='Copy answers';});}catch(e){}
  });
  if(clear)clear.addEventListener('click',function(){
    document.querySelectorAll('.opt input').forEach(function(i){i.checked=false;});
    saved={};try{localStorage.removeItem(key);}catch(e){}out.hidden=true;
  });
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
    if row.get("decision"):
        out.append(f'<a class="tag warn" href="#decisions">Decision {esc(row["decision"])}</a>')
    return "".join(out)


def row_html(row):
    ident = esc(row["id"])
    cell = f'<a class="mono" href="{esc(row["url"])}">{ident}</a>' if row.get("url") else f'<span class="mono">{ident}</span>'
    return (f'<tr><td class="id">{cell}</td><td>{esc(row.get("title"))}</td>'
            f'<td>{tags(row)}</td><td>{esc(row.get("next", ""))}</td></tr>')


def slug(text):
    return re.sub(r"[^a-z0-9]+", "-", text.lower()).strip("-") or "section"


def section_html(section, index):
    out = [f'<section id="s{index}-{slug(section.get("heading", ""))}"><h2>{esc(section.get("heading"))}</h2>']
    if section.get("note"):
        out.append(f'<p class="note" style="margin-top:8px">{esc(section["note"])}</p>')
    rows = section.get("rows", [])
    if rows:
        out.append('<div class="card scroll" style="margin-top:16px"><table><thead><tr>'
                   "<th>Issue</th><th>Title</th><th>Status</th><th>Next step</th></tr></thead><tbody>"
                   + "".join(row_html(r) for r in rows) + "</tbody></table></div>")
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
    return (f'<section id="{did}" class="card decision" data-id="{did}" data-title="{esc(decision.get("title"))}">'
            f'<div><span class="tag mono">{did}</span></div><h3>{esc(decision.get("title"))}</h3>'
            f'<p class="note">{esc(decision.get("body", ""))}</p>'
            f'<div class="unblocks">Unblocks {unblocks}</div>{"".join(options)}</section>')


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
    version = plan.get("version") or {}
    meta = ""
    if version:
        meta = ('<dl class="meta"><div><dt>Version</dt><dd><span class="mono">' + esc(version.get("number", "1"))
                + f'</span> · {esc(version.get("date", ""))} · {esc(version.get("reason", ""))}</dd></div></dl>')
    head = [f'<div class="overline">{esc(plan.get("eyebrow", "Cycle plan"))}</div><h1>{title}</h1>']
    if plan.get("subtitle"):
        head.append(f'<p class="lead">{esc(plan["subtitle"])}</p>')
    head.append(meta)
    if plan.get("summary"):
        head.append('<div class="card pad summary">' + "".join(f"<p>{esc(s)}</p>" for s in plan["summary"]) + "</div>")
    sections = plan.get("sections", [])
    rail_plan = "".join(f'<a href="#s{i}-{slug(s.get("heading", ""))}">{esc(s.get("heading"))}</a>' for i, s in enumerate(sections))
    plan_col = head + [section_html(s, i) for i, s in enumerate(sections)]
    if plan.get("unverified"):
        plan_col.append("<section><h2>Unverified</h2><ul class=\"plain\" style=\"margin-top:12px\">"
                        + "".join(f"<li>{esc(u)}</li>" for u in plan["unverified"]) + "</ul></section>")
    if plan.get("approval"):
        plan_col.append(f'<div class="callout"><strong>{esc(plan["approval"])}</strong>'
                        "Nothing has been implemented or changed in the tracker. Work starts only after you approve.</div>")
    dec_col = ['<div class="overline">Decisions</div><h1>What you need to decide</h1>',
               '<p class="lead">Each choice unblocks the issues listed under it. A recommendation is marked; the decision is yours.</p>',
               '<div class="card pad"><div class="actions"><button id="copy" class="primary" type="button">Copy answers</button>'
               '<button id="clear" class="outline" type="button">Clear</button></div>'
               '<pre id="answers" hidden style="margin-top:12px"></pre></div>']
    dec_col += [decision_html(d, known) for d in decisions]
    if not decisions:
        dec_col.append('<div class="callout"><strong>No decision is blocking an issue.</strong>Every open issue can start as planned.</div>')
    rail_dec = "".join(f'<a href="#{esc(d["id"])}">{esc(d["id"])} {esc(d.get("title"))}</a>' for d in decisions)
    tabs = ('<header class="tabs"><nav>'
            '<a href="#plan" data-tab="plan">Plan</a>'
            f'<a href="#decisions" data-tab="decisions">Decisions<span class="count">{len(decisions)}</span></a></nav></header>')
    body = (f'{tabs}<main id="view-plan" class="view"><nav class="rail" aria-label="Sections">{rail_plan}</nav>'
            f'<div class="col">{"".join(plan_col)}<p class="foot">Generated by leo-use-case-plan-my-cycle. Read-only plan.</p></div></main>'
            f'<main id="view-decisions" class="view" hidden><nav class="rail" aria-label="Decisions">{rail_dec}</nav>'
            f'<div class="col">{"".join(dec_col)}</div></main>')
    fonts = ('<link rel="stylesheet" href="https://fonts.googleapis.com/css2?'
             'family=Inter:wght@400;500;600&family=Geist+Mono&display=swap">')
    return ('<!DOCTYPE html>\n<html lang="en"><head><meta charset="utf-8">'
            '<meta name="viewport" content="width=device-width,initial-scale=1">'
            f'<title>{title}</title><meta name="claude:search" content="{esc(plan.get("search", SEARCH))}">'
            f"{fonts}<style>{build_css(theme)}</style></head><body>{body}<script>{JS}</script></body></html>\n")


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
    with open(target, "w", encoding="utf-8") as out:
        out.write(render(plan, theme, known))
    print(target)
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
