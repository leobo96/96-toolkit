---
name: create-web-page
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
    - skill: copy-build
      reason: Writes the page copy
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

Build a new web surface from brief to reviewed page. Design rules are
`web-design-rules`: load it and follow it; this skill only fixes the order and
the stops.

## Steps and their gates

1. **Ground.** Read the product context (`product-context` dependency) and run
   the `design-model` gate on DESIGN.md. A missing file is the one P0 that does
   not stop: with existing code, run `init-design` first; with none, the token
   plan of step 4 is the proposal. Any other P0 stops the run.
2. **Frame.** Mode per section, kind, one primary action, audience, traffic
   source. Ask through ask-user only what the files do not answer.
3. **Material and copy.** Inventory real, stand-in and absent. Copy comes from
   the `copy-build` dependency or the person; missing facts are marked, never
   invented.
4. **Plan.** Tokens, one sentence per section, the one idea, the signature
   moment, and any scroll scene with its beats and fallback. Attack it with
   the counterfactual test. Show it and get a go-ahead through ask-user before
   code; a new dependency is named there with its cost. If DESIGN.md is still
   missing, write the approved tokens into it in the `design-model` shape, so
   the hero and the reviewer have it.
5. **Hero alone.** Build the first screen through the `coder` dependency,
   render it at phone and desktop widths through the `browser` dependency, and
   have it reviewed by the `visual-review` dependency in a fresh context. Fix
   it before building the rest.
6. **Static page.** Every section, complete and readable with no motion.
7. **Motion.** Only what the plan named, on top of the static page.
8. **Gates.** Floor gates, the three answers test on a Persuade page
   (`landing-page.md`), share and search metadata, performance budget, and the
   scroll checks of `immersive-scroll.md` when there is a scene.
9. **Independent review** through the `visual-review` dependency in a fresh
   context; fix the findings, re-render and rerun the gates of step 8.

## Report

Modes, material inventory, decisions and gate waivers with reasons, what was
checked on a real render and on which widths, and what was not.
