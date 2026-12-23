---
name: refresh-web-page
description: Use when refreshing or redesigning an existing public web page or site - landing, marketing, pricing, docs, blog, portfolio. Not for a new page, app screens, or the leobo96 personal site, which has its own refresh rules.
user-invocable: false
argument-hint: <page source path (a URL alone is diagnosis only), and what should improve>
capabilities:
  inputs:
    - name: argument
      type: string
      required: false
      description: The page and the goal
  outputs:
    - name: report
      type: string
      description: What was built, what was verified and what was not
  preconditions:
    - skill: product-context
      reason: Grounds audience and proof
    - skill: design-model
      reason: Gates DESIGN.md
    - skill: coder
      reason: Writes the page code
    - skill: visual-review
      reason: Independent review
    - skill: browser
      reason: Renders and captures the page
  effects:
    - asks_user: true
      writes_outside: false
  eval:
    pass_criteria:
      - Skill completes without error
      - Output matches expected format
    timeout: 60
---

Asked to do this task itself (not loaded only for its rules): run `../../workflows/use-case-refresh-web-page.yml` (from this skill's folder) in `depends_on` order. These rules govern its steps and win on a conflict; a step naming this skill, or an alias of it, means these rules, so do not load it again.

# Refresh a web page

Change a page that exists without losing what works. Design rules are
`web-design-rules`: load it and follow it; this skill only fixes the order and
the stops.

## Steps and their gates

1. **Ground.** Read the product context (`product-context` dependency) and run
   the `design-model` gate on DESIGN.md. Missing file: run `init-design` from
   the existing code, then continue. Any other P0 stops the run. Changing the
   page needs its source. With only a URL, skip the DESIGN.md gate and the
   visual review: report the baseline and the three answers test, then stop.
2. **Baseline before any edit.** Screenshots through the `browser` dependency
   at phone, tablet and desktop;
   record links, anchors, form fields, handlers, headings, metadata and
   analytics hooks; note current load performance when it can be measured.
3. **Diagnose.** Have the page reviewed by the `visual-review` dependency in a
   fresh context, and run the three answers test on a Persuade page. State
   what to keep, not only what is wrong.
4. **Choose the depth** through ask-user, with the findings as evidence:
   polish (tells only), restyle (system, same layout), or redesign (system and
   layout, same content and wiring). Recommend the smallest one that fixes the
   findings.
5. **Plan.** What changes per section and what stays. Copy is kept unless a
   finding names it; new claims are asked. A redesign picks one direction
   whole. Scroll motion is added only when asked or agreed at this step. Show
   the plan and get a go-ahead through ask-user before code; it names removals,
   new claims, motion and new dependencies.
6. **Change** through the `coder` dependency, static first, motion last. A
   redesign starts with the hero, rendered and reviewed by the `visual-review`
   dependency in a fresh context before the rest.
7. **Compare.** Every item of the baseline record is present or its removal
   was agreed; before and after screenshots at the same widths; floor gates
   and performance no worse; the scroll checks of `immersive-scroll.md` when
   there is a scene.
8. **Independent review** through the `visual-review` dependency; fix the
   findings, re-render and rerun step 7.

## Report

Depth chosen, what changed and what was preserved, before and after images,
gate waivers with reasons, and what was not verified on a real render.
