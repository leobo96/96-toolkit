---
name: use-case-create-web-page
description: Use when building a new landing, marketing, pricing, docs, blog or portfolio page from a brief, including one with immersive scroll. Not for changing a page that exists, app screens or decks.
user-invocable: false
argument-hint: <the page to build, its audience and action>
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

Asked to do this task itself (not loaded only for its rules): run `../../workflows/use-case-create-web-page.yml` (from this skill's folder) in `depends_on` order. These rules govern its steps and win on a conflict; a step naming this skill, or an alias of it, means these rules, so do not load it again.

# Create a web page

**References first.** Do not design until the gate of the `design-repository` dependency has passed: references from Mobbin and from Refero, searched and recorded.

Build a new web surface from brief to reviewed page. Design rules are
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
   and the `design-model` gate on DESIGN.md. A missing file does not stop here,
   whatever the gate says: with existing code, run `use-case-init-design` first; with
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
