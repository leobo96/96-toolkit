---
name: use-case-refresh-web-page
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
    - skill: design-repository
      reason: No design before Mobbin and Refero references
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

**References first.** Do not design until the gate of the `design-repository` dependency has passed: references from Mobbin and from Refero, searched and recorded.

Change a page that exists without losing what works. Design rules are
`web-design-rules`: load it and follow it; this skill only fixes the order and
the stops.

## Both workflows

- **Project facts.** Step 1 also reads the page's nearest README, its tests,
  post-build checks and CI job, and lists the decisions they encode. A plan
  that breaks one names it and asks. Those commands run at every gate; a
  failure blocks.
- **DESIGN.md must describe this surface:** its name, stylesheet and packages
  match what the page imports. If it builds on a design-system package, that
  package's rules are binding. If it describes another surface, ask before
  using it.
- **No PRODUCT.md:** take audience, job and proof from the README and the page,
  mark them inferred, ask only the gaps. Offer to write it, never silently.
- **Renders** are at 390, 768 and 1440 px, in every locale and theme the page
  ships. A check the browser cannot run is reported as not verified.
- **Review** means a fresh agent that loads the `visual-review` dependency and
  gets the renders, gate output, references, decisions and waivers. Fix P0 and P1, list
  the rest; after two rounds, ask.
- **Decision log:** one file, named in the plan, written from the plan step on.
- **Scroll that fails "Earn it first"** (`immersive-scroll.md`): say which test
  fails and ask: stacked page (recommended), one scene with a stated meaning,
  or a recorded override. Floor items are never overridden.

## Steps and their gates

Before the plan or the depth choice, the `references` step runs: pass the `design-repository` gate and write the record in the decision log, starting that file then.

1. **Ground.** Product context (`product-context` dependency), project facts,
   and the `design-model` gate on DESIGN.md. Missing file: run `use-case-init-design`
   from the existing code, then continue. Any other P0 stops the run. Changing
   the page needs its source. With only a URL, skip the DESIGN.md gate and the
   visual review: report the baseline and the three answers test, then stop.
2. **Baseline before any edit.** Build and serve the source locally, note how
   it differs from live, and capture it through the `browser` dependency.
   Record links, anchors, form fields, handlers, headings, metadata and
   analytics hooks, and load performance when it can be measured. Keep record
   and screenshots in one named folder.
3. **Diagnose.** Review the page, and run the three answers test when its
   current or requested job is Persuade. State what to keep, not only what is
   wrong.
4. **Choose the depth** through ask-user, with the findings as evidence:
   polish (tells only), restyle (system, same layout), redesign (system and
   layout, same content and wiring), or repurpose (the page's job or mode
   changes, for example an index into a landing page). Recommend the smallest
   one that meets the request and the findings, never less than the request
   names. A repurpose also runs steps 2 to 4 of `use-case-create-web-page` (frame,
   material and copy, plan), and lists every section and link that moves or
   goes.
5. **Plan.** What changes per section and what stays. Outside a repurpose, copy
   is kept unless a finding names it. New claims are asked. A redesign picks
   one direction whole. Scroll motion is added only when asked or agreed at
   this step. Show the plan and get a go-ahead through ask-user before code; it
   names removals, new claims, motion and new dependencies.
6. **Change** through the `coder` dependency, static first, motion last. A
   redesign or repurpose starts with the hero, reviewed before the rest.
7. **Compare.** Every item of the baseline record is present or its removal
   was agreed; before and after screenshots at the same widths; project checks
   and floor gates pass; performance no worse; canonical and social URLs match
   the deployed address; the scroll checks of `immersive-scroll.md` when there
   is a scene.
8. **Independent review**; re-render and rerun step 7 after fixes.

## Report

Depth chosen, what changed and what was preserved, before and after images,
gate waivers with reasons, and what was not verified on a real render.
