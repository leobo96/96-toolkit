---
name: use-case-refresh-ui
description: Use when the person asks for a UI refresh, redesign pass or visual polish of a surface; request type = refresh ui.
allowed-tools: ''
user-invocable: false
capabilities:
  inputs:
  outputs:
    - name: result
      type: string
      description: Result of the skill execution
  preconditions:
    - skill: ui-designer
      reason: References ui-designer in skill body
    - skill: agentic-manager-product
      reason: References agentic-manager-product in skill body
    - skill: prototype-reviewer
      reason: References prototype-reviewer in skill body
    - skill: eng
      reason: References eng in skill body
    - skill: ui-designer-reviewer
      reason: References ui-designer-reviewer in skill body
    - skill: eng-reviewer
      reason: References eng-reviewer in skill body
  effects:
    - asks_user: false
      writes_outside: false
  eval:
    pass_criteria:
      - Skill completes without error
      - Output matches expected format
    timeout: 60
---


# Request type: refresh ui

A refresh ui request changes how a surface looks or behaves for the person without adding a capability: focus rings, touch targets, dark-mode tokens, spacing, typography, a surface's visual hierarchy, or motion per `DESIGN.md`. It routes to **product** (`ui-designer → eng`) for anything beyond a mechanical tier S edit.

## When to use

- The ask is "refresh", "polish", "redesign" or "visual" of an existing surface.
- No new endpoint, schema, persisted shape or external dependency is needed.
- The stack exists for the surface being changed.

## Pre-check: DESIGN.md exists

Before any visual work, run the `design-md-model` gate on the surface's repo (exists, not a placeholder, follows the model):

- **`DESIGN.md` exists and the gate has no P0** → proceed to sizing below; report P1/P2 findings in the plan. Use its tokens (color, typography, spacing, radius, motion) as the source of truth.
- **`DESIGN.md` does not exist** → route to **product** (`agentic-manager-product`) to build one first: `ui-designer` (design canvas → DESIGN.md tokens) → `ui-designer-reviewer` (design canvas audit). Only after DESIGN.md exists does the refresh-ui flow continue.

## Sizing and routing

- **Tier S** when the edit is three files or fewer, one module, no new abstraction, and the exact change is known (token tweak, focus-ring fix, one surface's spacing). One-line plan, edit directly, run the narrow checks, report. If it renames or rewords anything a person sees, grep message files and UI specs for the old text and fix what you find — no reviewer runs at tier S.
- **Tier M** when one module/package is touched with a known approach and no open design question: route to **product** (`agentic-manager-product`), which orchestrates `ui-designer-reviewer` (visual design review) → **mandatory confirmation gate** → `ui-designer` (canvas spec for the surface) → `eng` (implementation) → `eng-reviewer` (convention + load-speed check when risky). No code edits at tier M until the confirmation gate is passed.
- **Tier L** when there is an open design question, multiple surfaces, or a design-system decision: route to **product** (`agentic-manager-product`), which runs the full product flow: `ui-designer-reviewer` (visual-design completeness) → **mandatory confirmation gate** → `ui-designer` (canvas spec) → `ui-designer-reviewer` (canvas audit) → `prototype-reviewer` (prototype usability, if a prototype artifact is built) → `eng` (implementation) → `eng-reviewer` (code review). Wait for the person's go-ahead before editing at tier L; also wait at the confirmation gate after design review.

## Mandatory confirmation gate after visual design review

**This is a hard stop.** After `ui-designer-reviewer` completes the visual design review (findings on DESIGN.md internal coherence: contradictions between sections, undefined tokens, incomplete rules, contradictions with anti-goals, references to deleted files), **stop immediately**. Do not proceed to design canvas, prototype, or code.

1. Present the review findings to the person.
2. Ask explicitly: **"Proceed to design canvas and implementation, or revise the design first?"**
3. Wait for an explicit answer.
   - If the person says **proceed** → continue to design canvas (step 3 below).
   - If the person says **revise** → stop; do not edit code. Report findings and await instruction.
   - If there is **no explicit answer** → do not proceed. Report findings and await instruction.

This gate applies at **both tier M and tier L**. Do not move from design review to prototype or code without an explicit "proceed" from the person. The gate is not optional, not skippable, and not inferrable from silence.

## Product flow (tier M/L)

The entry shell does not do refresh-ui work itself at tier M/L; it writes the brief and hands off to product:

1. **Visual design review** (`ui-designer-reviewer`): DESIGN.md internal coherence → findings (contradictions between sections, undefined tokens, incomplete rules, contradictions with anti-goals, references to deleted files)
2. **Confirmation gate** ← **hard stop**; ask the person whether to proceed
3. **Design canvas** (`ui-designer`): canvas spec for the surface being refreshed, grounded in `DESIGN.md` tokens
4. **Design canvas review** (`ui-designer-reviewer`): canvas spec → audit report
5. **Prototype** (the `prototype-gate` dependency, tier L only; always before the implementation plan): build, publish and review (`prototype-reviewer`) the prototype artifact → usability scores + findings → the person picks a variant
6. **Code** (`eng`): implemented code per canvas spec
7. **Code review** (`eng-reviewer`): convention + load-speed findings

Tier M skips step 5 (prototype); tier L runs all steps. Steps 3–7 run **only after** the person explicitly confirms at step 2.

## Build DESIGN.md if missing

If `DESIGN.md` is missing for the surface:

1. Route to product (`agentic-manager-product`).
2. `ui-designer` builds the DESIGN.md: color palette (oklch), typography stack (self-hosted Newsreader + system mono), radii, spacing, motion, component tokens.
3. `ui-designer-reviewer` audits the DESIGN.md for consistency and completeness.
4. Only then proceed with the refresh-ui sizing above.

## Consent boundary

This skill edits source files only; it does not commit, push, or deploy. Ask before opening a PR or pushing to origin/main.

## Report, in this order

1. Status line first: `DONE`, `DONE_WITH_CONCERNS`, `BLOCKED` or `NEEDS_CONTEXT`, one line of why when not `DONE`, opening with the tier line.
2. Routing decision: direct (tier S) or handed to product, with the product skill name; DESIGN.md status (exists / built / missing).
3. Design review findings and confirmation gate outcome (proceeded / stopped for revision / awaiting confirmation).
4. Files changed (if direct work at tier S).
5. Checks run: typecheck, build, lint and browser verification (desktop light, dark-mode toggle, mobile breakpoint).
6. Anything unverified or risky (for UI, what could not be exercised in a browser), and what was not built.
