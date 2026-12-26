---
name: web-page-building
description: "Use when building or changing a public web page - landing, marketing, pricing, docs, blog, portfolio. Not for app screens, decks or the leobo96 personal site, which has its own refresh rules."
user-invocable: false
argument-hint: <the page to build or change, and its audience or what should improve>
capabilities:
  inputs:
    - name: argument
      type: string
      required: false
      description: The brief for the page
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
    - skill: copy-review
      reason: Judges the page copy
  effects:
    - asks_user: true
      writes_outside: false
  eval:
    pass_criteria:
      - Skill completes without error
      - Output matches expected format
    timeout: 60
---

# Web page building

Asked to do a whole job (not loaded only for its rules), run its workflow in `depends_on` order (paths from this skill's folder):

- create web page: `../../workflows/use-case-create-web-page.yml`
- refresh web page: `../../workflows/use-case-refresh-web-page.yml`

A step naming this skill means these rules.

**References first.** Do not design until the gate of the `design-repository` dependency has passed: references from Mobbin and from Refero, searched and recorded.

Two jobs share this skill: "New page" and "Changing a page that exists". Follow "Both workflows" and then only the section of your job. Design rules are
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

# New page

## Steps and their gates

Before the plan or the depth choice, the `references` step runs: pass the `design-repository` gate and write the record in the decision log, starting that file then.

1. **Ground.** Product context (`product-context` dependency), project facts,
   and the `design-model` gate on DESIGN.md. A missing file does not stop here,
   whatever the gate says: with existing code, run `../../workflows/use-case-init-design.yml` first; with
   none, the token plan of step 4 is the proposal. Any other P0 stops the run.
2. **Frame.** Mode per section, kind, one primary action, audience, traffic
   source. Where it lives: repo, path, stack, URL, and whether it replaces,
   sits beside or links from existing pages. If a page already does this job,
   ask whether to refresh it instead. Ask through ask-user only what the files
   do not answer.
3. **Material and copy.** Inventory real, stand-in and absent, and write a
   claim ledger: each claim with its source. Draft the copy from it, or take
   the person's; have the `copy-review` dependency judge it when it accepts
   this kind of page. Missing facts are marked, never invented.
4. **Plan.** Tokens, one sentence per section, the one idea, the signature
   moment, and any scroll scene with its beats and fallback. Attack it with
   the counterfactual test. Show it with the copy and get a go-ahead through
   ask-user before code; a new dependency is named there with its cost. If
   DESIGN.md is still missing, write the approved tokens into it in the
   `design-model` shape.
5. **Hero alone.** Build the first screen through the `coder` dependency,
   render it through the `browser` dependency and review it. Fix it before
   building the rest.
6. **Static page.** Every section, complete and readable with no motion.
7. **Motion.** Only what the plan named, on top of the static page.
8. **Gates.** Project checks, floor gates, the three answers test on a Persuade
   page (`landing-page.md`), title, description, social card and canonical URL
   matching the deployed address, performance (largest paint under 2.5 s,
   layout shift under 0.1, added script size stated), and the scroll checks of
   `immersive-scroll.md` when there is a scene.
9. **Independent review**; re-render and rerun step 8 after fixes.

## Report

Modes, material inventory, decisions and gate waivers with reasons, what was
checked on a real render and on which widths, and what was not.

# Changing a page that exists


## Steps and their gates

Before the plan or the depth choice, the `references` step runs: pass the `design-repository` gate and write the record in the decision log, starting that file then.

1. **Ground.** Product context (`product-context` dependency), project facts,
   and the `design-model` gate on DESIGN.md. Missing file: run `../../workflows/use-case-init-design.yml`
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
   names. A repurpose also runs steps 2 to 4 of "New page" (frame,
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
