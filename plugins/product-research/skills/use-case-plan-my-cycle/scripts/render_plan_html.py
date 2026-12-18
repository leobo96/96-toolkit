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
    render_plan_html.py plan.json out.html [--theme theme.json] [--issues issues.json] [--lang it|en]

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
      {"id": "DEV-4596", "size": "S", "next": "...", "decision": "D2", "link": "optional URL",
      "group": "optional sub-heading, e.g. completion status; a row starts a new sub-group when it changes"}]}],
  "decisions": [{"id": "D1", "title": "...", "owner": "Leo", "body": "...", "unblocks": ["PLA-577"],
      "options": [{"label": "...", "detail": "...", "recommended": true}]}],
  "unverified": ["..."], "approval": "Do you approve this plan?"
}
`collapsed_groups`: list of row `group` labels that start folded (e.g. ["✅ Fatte"]). `db`: true makes Save write each answer to the page database (`claude.use("db")`, collection `decisions`) so Claude can read it; the page declares that capability when published. `labels` overrides single page labels (e.g. {"plan": "Spec"} renames the first tab). `lang` (or --lang) picks the page language: en (default) or it. Plan text (title, rows, decisions)
is written by the caller in that language; the page's own labels come from STRINGS.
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
.rail summary::before{content:"\\25B8";font-size:10px}
.rail[open] summary::before{content:"\\25BE"}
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
.tog{cursor:pointer}.tog::before,tr.grp th::before{content:"\\25BE";font-size:12px;margin-right:8px;color:var(--ink-tertiary);font-weight:400}
.tog[aria-expanded=false]::before,tr.grp th[aria-expanded=false]::before{content:"\\25B8"}
tr[hidden]{display:none}tr.grp th{cursor:pointer;background:var(--inset);color:var(--ink-secondary);border-bottom:1px solid var(--line)}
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
@media print{.sbody[hidden]{display:block!important}tr[hidden]{display:table-row!important}body{background:#fff;color:#000}.tabs,.rail,.actions,#answers,.subtabs,form{display:none!important}.view[hidden]{display:grid!important}.view+.view{break-before:page}.card,tr{break-inside:avoid}}
"""

JS = """
(function(){
  var views=['plan','decisions'],key='plan-decisions:'+document.title,state={},filter='open';
  try{state=JSON.parse(localStorage.getItem(key)||'{}');}catch(e){}
  var dbh=null,written={};
  function persist(){
    try{localStorage.setItem(key,JSON.stringify(state));}catch(e){}
    if(!dbh)return;
    Object.keys(state).forEach(function(id){
      var s=state[id];if(!s||s.saved===undefined)return;
      var j=JSON.stringify(s);if(written[id]===j)return;written[id]=j;
      try{dbh.doc('decisions/'+id).set(JSON.parse(j)).catch(function(){delete written[id];});}catch(e){delete written[id];}
    });
  }
  function show(){
    var h=(location.hash||'#plan').slice(1);if(views.indexOf(h)<0)h='plan';
    views.forEach(function(v){
      var el=document.getElementById('view-'+v);if(el)el.hidden=(v!==h);
      var t=document.querySelector('[data-tab="'+v+'"]');if(t)t.setAttribute('aria-selected',v===h?'true':'false');
    });
  }
  window.addEventListener('hashchange',show);show();
  function fold(el,open){
    el.setAttribute('aria-expanded',open?'true':'false');
    if(el.classList.contains('tog')){el.nextElementSibling.hidden=!open;return;}
    var tr=el.parentNode.nextElementSibling;
    while(tr&&!tr.classList.contains('grp')){tr.hidden=!open;tr=tr.nextElementSibling;}
  }
  document.querySelectorAll('.tog,tr.grp th').forEach(function(el){
    el.addEventListener('click',function(){fold(el,el.getAttribute('aria-expanded')!=='true');});
    el.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();fold(el,el.getAttribute('aria-expanded')!=='true');}});
  });
  var cards=Array.prototype.slice.call(document.querySelectorAll('.dec'));
  function paint(){
    var open=0,done=0;
    cards.forEach(function(c){
      var s=state[c.dataset.id]||{},saved=!!s.saved;
      if(saved)done++;else open++;
      var pill=c.querySelector('.pill');pill.textContent=saved?@js:decided1@:@js:open1@;pill.className='pill tag '+(saved?'ok':'warn');
      c.hidden=(filter==='open')===saved;
      var note=c.querySelector('textarea');
      var sv=c.querySelector('.saved');sv.textContent=saved?(dbh?@js:saved_db@:@js:saved@):'';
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
      if(!(state[id]&&state[id].choice!==undefined)){err.textContent=@js:choose@;return;}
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
      return c.dataset.id+' '+c.dataset.title+': '+(s.label||@js:undecided@)+(s.saved?'':' '+@js:not_saved@)+(s.note?' - '+s.note:'');
    }).join('\\n');
  }
  var copy=document.getElementById('copy'),clear=document.getElementById('clear'),out=document.getElementById('answers');
  if(copy)copy.addEventListener('click',function(){
    var text=answers();out.textContent=text;out.hidden=false;
    try{navigator.clipboard.writeText(text).then(function(){copy.textContent=@js:copied@;},function(){});}catch(e){}
  });
  if(clear)clear.addEventListener('click',function(){
    if(dbh)Object.keys(state).forEach(function(id){try{dbh.doc('decisions/'+id).delete();}catch(e){}});written={};state={};persist();
    cards.forEach(function(c){c.querySelectorAll('input').forEach(function(i){i.checked=false;});c.querySelector('textarea').value='';});
    out.hidden=true;paint();
  });
  paint();
  if(window.claude&&claude.use)claude.use('db').then(function(d){
    if(!d)return;
    dbh=d;
    d.collection('decisions').onSnapshot(function(snap){
      snap.docs.forEach(function(doc){
        var id=doc.id,v=doc.data(),c=document.getElementById(id);
        if(!c||!v)return;
        var j=JSON.stringify(v);if(written[id]===j)return;
        written[id]=j;state[id]=JSON.parse(j);
        c.querySelectorAll('input[type=radio]').forEach(function(i){i.checked=(String(v.choice)===i.value);});
        var ta=c.querySelector('textarea');if(ta&&document.activeElement!==ta)ta.value=v.note||'';
      });
      try{localStorage.setItem(key,JSON.stringify(state));}catch(e){}
      paint();
      persist();
    });
  }).catch(function(){});
})();
"""


STRINGS = {
    "en": {
        "lang": "en", "eyebrow": "Cycle plan", "plan": "Plan", "decisions": "Decisions", "index": "Index", "overview": "Overview",
        "unverified": "Unverified", "versions": "Versions", "version": "Version", "date": "Date", "changes": "Changes",
        "issue": "Issue", "title": "Title", "status": "Status", "basis": "Basis", "next": "Next step",
        "legend": "Legend", "legend_c": "Confirmed: you approved it", "legend_d": "Derived: follows from a rule or from confirmed work",
        "legend_a": "Open: waits for a decision in the Decisions tab", "recommended": "Recommended", "decides": "Decides",
        "you": "you", "unblocks": "Unblocks", "note_for": "Note for", "note_ph": "Optional note", "save": "Save", "reopen": "Reopen",
        "open": "Open", "decided": "Decided", "open1": "Open", "decided1": "Decided", "saved": "Saved in this browser", "saved_db": "Saved in the page database", "choose": "Choose an option first.",
        "undecided": "undecided", "not_saved": "(not saved)", "copy": "Copy answers", "copied": "Copied", "clear": "Clear all",
        "decide_h": "What you need to decide",
        "decide_p": "Each choice unblocks the issues listed under it. A recommendation is marked; the decision is yours. "
                    "Saving keeps your answer in this browser only: use Copy answers to send them back.",
        "decide_p_db": "Each choice unblocks the issues listed under it. A recommendation is marked; the decision is yours. Saving writes your answer to the page database, where Claude reads it; it also stays in this browser.", "empty": "Nothing in this list.", "no_dec": "No decision is blocking an issue.", "no_dec_p": "Every open issue can start as planned.",
        "approval_p": "Nothing has been implemented or changed in the tracker. Work starts only after you approve.",
        "artifact": "Decision page", "foot": "Generated by use-case-plan-my-cycle. Read-only plan.",
        "states": {}, "priorities": {},
    },
    "it": {
        "lang": "it", "eyebrow": "Piano del ciclo", "plan": "Piano", "decisions": "Decisioni", "index": "Indice", "overview": "Panoramica",
        "unverified": "Non verificato", "versions": "Versioni", "version": "Versione", "date": "Data", "changes": "Modifiche",
        "issue": "Issue", "title": "Titolo", "status": "Stato", "basis": "Base", "next": "Prossimo passo",
        "legend": "Legenda", "legend_c": "Confermato: lo hai approvato", "legend_d": "Derivato: segue da una regola o da lavoro confermato",
        "legend_a": "Aperto: attende una decisione nella scheda Decisioni", "recommended": "Consigliata", "decides": "Decide",
        "you": "tu", "unblocks": "Sblocca", "note_for": "Nota per", "note_ph": "Nota facoltativa", "save": "Salva", "reopen": "Riapri",
        "open": "Aperte", "decided": "Decise", "open1": "Aperta", "decided1": "Decisa", "saved": "Salvato in questo browser", "saved_db": "Salvato nel database", "choose": "Scegli prima un'opzione.",
        "undecided": "non decisa", "not_saved": "(non salvata)", "copy": "Copia risposte", "copied": "Copiato", "clear": "Cancella tutto",
        "decide_h": "Cosa devi decidere",
        "decide_p": "Ogni scelta sblocca le issue elencate sotto. La raccomandazione è segnata; la decisione è tua. "
                    "Il salvataggio tiene la risposta solo in questo browser: usa Copia risposte per inviarle.",
        "decide_p_db": "Ogni scelta sblocca le issue elencate sotto. La raccomandazione è segnata; la decisione è tua. Il salvataggio scrive la risposta nel database della pagina, dove Claude la legge; resta anche in questo browser.", "empty": "Nessun elemento in questa lista.", "no_dec": "Nessuna decisione blocca una issue.", "no_dec_p": "Ogni issue aperta può partire come pianificato.",
        "approval_p": "Nulla è stato implementato né modificato nel tracker. Il lavoro parte solo dopo la tua approvazione.",
        "artifact": "Pagina decisione", "foot": "Generato da use-case-plan-my-cycle. Piano in sola lettura.",
        "states": {"Todo": "Da fare", "In Progress": "In corso", "Backlog": "Backlog", "In Review": "In revisione", "Triage": "Triage"},
        "priorities": {"Urgent": "Urgente", "High": "Alta", "Medium": "Media", "Low": "Bassa"},
    },
}
L = STRINGS["en"]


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
        out.append(f'<span class="tag {"info" if state == "In Progress" else ""}">{esc(L["states"].get(state, state))}</span>')
    priority = row.get("priority")
    if priority and priority != "No priority":
        out.append(f'<span class="tag {"warn" if priority in ("Urgent", "High") else ""}">{esc(L["priorities"].get(priority, priority))}</span>')
    if row.get("size"):
        out.append(f'<span class="tag">{esc(row["size"])}</span>')
    return "".join(out)


def link_html(row):
    if not row.get("link"):
        return ""
    return f' <a href="{esc(row["link"])}">{esc(L["artifact"])}</a>'


def row_html(row, section):
    ident = esc(row["id"])
    cell = f'<a class="mono" href="{esc(row["url"])}">{ident}</a>' if row.get("url") else f'<span class="mono">{ident}</span>'
    return (f'<tr><td class="id">{cell}</td><td>{esc(row.get("title"))}</td><td>{tags(row)}</td>'
            f'<td>{basis_tag(row, section)}</td><td>{esc(row.get("next", ""))}{link_html(row)}</td></tr>')


COLLAPSED_GROUPS = set()


def rows_html(rows, section):
    """Rows in order; a row's optional `group` label opens a sub-header row whenever it changes.
    A group named in the plan's `collapsed_groups` starts folded."""
    out, current = [], None
    for row in rows:
        group = row.get("group")
        if group and group != current:
            open_ = group not in COLLAPSED_GROUPS
            out.append(f'<tr class="grp"><th colspan="5" role="button" tabindex="0" aria-expanded="{"true" if open_ else "false"}">{esc(group)}</th></tr>')
        current = group or current
        hidden = "" if not current or current not in COLLAPSED_GROUPS else " hidden"
        out.append(row_html(row, section).replace("<tr>", f"<tr{hidden}>", 1))
    return "".join(out)


def slug(text):
    return re.sub(r"[^a-z0-9]+", "-", text.lower()).strip("-") or "section"


def section_id(index, section):
    return f's{index + 1}-{slug(section.get("heading", ""))}'


def section_html(section, index):
    out = [f'<section id="{section_id(index, section)}"><h2 class="tog" role="button" tabindex="0" aria-expanded="true"><span class="n">{index + 1}</span>{esc(section.get("heading"))}</h2><div class="sbody">']
    if section.get("note"):
        out.append(f'<p class="note" style="margin-top:8px">{esc(section["note"])}</p>')
    rows = section.get("rows", [])
    if rows:
        out.append('<div class="card scroll" style="margin-top:16px"><table><thead><tr>'
                   f'<th>{L["issue"]}</th><th>{L["title"]}</th><th>{L["status"]}</th><th>{L["basis"]}</th><th>{L["next"]}</th></tr></thead><tbody>'
                   + rows_html(rows, section) + "</tbody></table></div>")
    out.append("</div></section>")
    return "".join(out)


def decision_html(decision, known):
    did = esc(decision["id"])
    unblocks = "".join(
        f'<a class="tag mono" href="{esc(known[i]["url"])}">{esc(i)}</a>' if i in known else f'<span class="tag mono">{esc(i)}</span>'
        for i in decision.get("unblocks", [])
    )
    options = []
    for n, opt in enumerate(decision.get("options", [])):
        rec = f' <span class="tag ok">{L["recommended"]}</span>' if opt.get("recommended") else ""
        options.append(
            f'<label class="opt"><input type="radio" name="{did}" value="{n}" data-label="{esc(opt["label"])}">'
            f'<span><b>{esc(opt["label"])}</b>{rec}<span class="d">{esc(opt.get("detail", ""))}</span></span></label>'
        )
    return (f'<article id="{did}" class="card dec" data-id="{did}" data-title="{esc(decision.get("title"))}">'
            f'<header><span class="tag mono did">{did}</span><h3>{esc(decision.get("title"))}</h3>'
            f'<span class="pill tag warn">{L["open1"]}</span>'
            f'<span class="owner">{L["decides"]}: {esc(decision.get("owner", L["you"]))}</span></header>'
            f'<div class="ctx"><p>{esc(decision.get("body", ""))}</p></div>'
            f'<div class="unblocks">{L["unblocks"]} {unblocks}</div>'
            f'<form onsubmit="return false">{"".join(options)}'
            f'<textarea aria-label="{L["note_for"]} {did}" placeholder="{L["note_ph"]}"></textarea>'
            f'<div class="actions"><button class="primary save" type="button">{L["save"]}</button>'
            f'<button class="outline reopen" type="button">{L["reopen"]}</button>'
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


def build_js():
    out = JS
    for key, value in L.items():
        if isinstance(value, str):
            out = out.replace(f"@js:{key}@", json.dumps(value))
    return out


def render(plan, theme, known):
    global L
    L = dict(STRINGS.get(plan.get("lang") or "en", STRINGS["en"]))
    COLLAPSED_GROUPS.clear()
    COLLAPSED_GROUPS.update(plan.get("collapsed_groups", []))
    L.update(plan.get("labels") or {})
    title = esc(plan.get("title", "Plan"))
    decisions = plan.get("decisions", [])
    sections = plan.get("sections", [])
    version = plan.get("version") or {}

    info = []
    if version:
        info.append((L["version"], f'<span class="mono">{esc(version.get("number", "1"))}</span> · {esc(version.get("date", ""))} · {esc(version.get("reason", ""))}'))
    info += [(esc(i.get("label")), esc(i.get("value"))) for i in plan.get("info", [])]
    meta = '<dl class="meta">' + "".join(f"<div><dt>{k}</dt><dd>{v}</dd></div>" for k, v in info) + "</dl>" if info else ""
    legend = ('<div class="legend" aria-label="'+L["legend"]+'">'
              f'<span><span class="tag ok">C</span> {L["legend_c"]}</span>'
              f'<span><span class="tag info">D</span> {L["legend_d"]}</span>'
              f'<span><span class="tag warn">A</span> {L["legend_a"]}</span></div>')

    masthead = (f'<div class="masthead"><div class="in"><div class="overline">{esc(plan.get("eyebrow", L["eyebrow"]))}</div>'
                f'<h1>{title}</h1>' + (f'<p class="lead">{esc(plan["subtitle"])}</p>' if plan.get("subtitle") else "") + "</div></div>")
    tabs = ('<header class="tabs"><nav>'
            f'<a href="#plan" data-tab="plan">{L["plan"]}</a>'
            f'<a href="#decisions" data-tab="decisions">{L["decisions"]}<span class="badge" id="badge-open">{len(decisions)}</span></a></nav></header>')

    rail_items = [('info', L["overview"])] + [(section_id(i, s), f"{i + 1} · {s.get('heading')}") for i, s in enumerate(sections)]
    if plan.get("unverified"):
        rail_items.append(("unverified", L["unverified"]))
    if plan.get("versions"):
        rail_items.append(("versions", L["versions"]))
    rail_plan = (f'<details class="rail" aria-label="{L["index"]}"><summary>{L["index"]}</summary><ol>'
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
        col.append(f'<section id="unverified"><h2>{L["unverified"]}</h2><ul class="plain" style="margin-top:12px">'
                   + "".join(f"<li>{esc(u)}</li>" for u in plan["unverified"]) + "</ul></section>")
    if plan.get("approval"):
        col.append(f'<div class="callout"><strong>{esc(plan["approval"])}</strong>'
                   + L["approval_p"] + "</div>")
    if plan.get("versions"):
        col.append(f'<section id="versions"><h2>{L["versions"]}</h2><div class="card scroll" style="margin-top:16px"><table><thead><tr>'
                   f'<th>{L["version"]}</th><th>{L["date"]}</th><th>{L["changes"]}</th></tr></thead><tbody>'
                   + "".join(f'<tr><td><span class="mono">{esc(v.get("number"))}</span></td><td>{esc(v.get("date"))}</td><td>{esc(v.get("changes"))}</td></tr>'
                             for v in plan["versions"]) + "</tbody></table></div></section>")
    col.append(f'<p class="foot">{L["foot"]}</p>')

    rail_dec = (f'<details class="rail" aria-label="{L["decisions"]}"><summary>{L["decisions"]}</summary><ol>'
                + "".join(f'<li><a href="#decisions" data-go="{esc(d["id"])}">{esc(d["id"])} · {esc(d.get("title"))}</a></li>' for d in decisions)
                + "</ol></details>")
    dec_col = [f'<section><h2>{L["decide_h"]}</h2><p class="note" style="margin-top:8px">{L["decide_p_db" if plan.get("db") else "decide_p"]}</p></section>',
               f'<div class="card pad"><div class="actions"><button id="copy" class="primary" type="button">{L["copy"]}</button>'
               f'<button id="clear" class="outline" type="button">{L["clear"]}</button></div><pre id="answers" hidden></pre></div>',
               f'<div class="subtabs" role="tablist"><button type="button" role="tab" data-filter="open" aria-selected="true">{L["open"]} '
               f'<span id="n-open">0</span></button><button type="button" role="tab" data-filter="done" aria-selected="false">{L["decided"]} '
               '<span id="n-done">0</span></button></div>']
    dec_col += [decision_html(d, known) for d in decisions]
    dec_col.append('<p id="empty" class="empty" hidden>' + L["empty"] + '</p>')
    if not decisions:
        dec_col.append(f'<div class="callout"><strong>{L["no_dec"]}</strong>{L["no_dec_p"]}</div>')

    body = (f'{masthead}{tabs}'
            f'<main id="view-plan" class="view"><div class="col">{"".join(col)}</div>{rail_plan}</main>'
            f'<main id="view-decisions" class="view" hidden><div class="col">{"".join(dec_col)}</div>{rail_dec}</main>')
    fonts = ('<link rel="stylesheet" href="https://fonts.googleapis.com/css2?'
             'family=Inter:wght@400;500;600&family=Geist+Mono&display=swap">')
    return ('<!DOCTYPE html>\n<html lang="'+L["lang"]+'"><head><meta charset="utf-8">'
            '<meta name="viewport" content="width=device-width,initial-scale=1">'
            f'<title>{title}</title><meta name="claude:search" content="{esc(plan.get("search", SEARCH))}">'
            f"{fonts}<style>{build_css(theme)}</style></head><body>{body}<script>{build_js()}</script></body></html>\n")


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
        if a in ("--theme", "--issues", "--lang"):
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
    if "--lang" in options:
        plan["lang"] = options["--lang"]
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
