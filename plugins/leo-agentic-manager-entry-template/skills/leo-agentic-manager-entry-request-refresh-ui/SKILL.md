---
name: leo-agentic-manager-entry-request-refresh-ui
description: Use when the person asks for a UI refresh, redesign pass or visual polish of a surface; request type = refresh ui.
allowed-tools: ''
user-invocable: false
---

# Request type: refresh ui

A refresh ui request changes how a surface looks or behaves for the person without adding a capability: focus rings, touch targets, dark-mode tokens, spacing, typography, a surface's visual hierarchy, or motion per `DESIGN.md`. It routes to **product** (`leo-ui-designer → leo-eng`) for anything beyond a mechanical tier S edit.

## When to use

- The ask is "refresh", "polish", "redesign" or "visual" of an existing surface.
- No new endpoint, schema, persisted shape or external dependency is needed.
- The stack exists for the surface being changed.

## Pre-check: DESIGN.md exists

Before any visual work, confirm `DESIGN.md` exists for the surface being changed:

- **`DESIGN.md` exists** → proceed to sizing below. Use its tokens (color, typography, spacing, radius, motion) as the source of truth.
- **`DESIGN.md` does not exist** → route to **product** (`leo-agentic-manager-product`) to build one first: `leo-ui-designer` (design canvas → DESIGN.md tokens) → `leo-ui-designer-reviewer` (design canvas audit). Only after DESIGN.md exists does the refresh-ui flow continue.

## Sizing and routing

- **Tier S** when the edit is three files or fewer, one module, no new abstraction, and the exact change is known (token tweak, focus-ring fix, one surface's spacing). One-line plan, edit directly, run the narrow checks, report. If it renames or rewords anything a person sees, grep message files and UI specs for the old text and fix what you find — no reviewer runs at tier S.
- **Tier M** when one module/package is touched with a known approach and no open design question: route to **product** (`leo-agentic-manager-product`), which orchestrates `leo-ui-designer-reviewer` (visual design review) → **confirmation gate** → `leo-ui-designer` (canvas spec for the surface) → `leo-eng` (implementation) → `leo-eng-reviewer` (convention + load-speed check when risky). No person go-ahead needed at tier M except the confirmation gate after design review.
- **Tier L** when there is an open design question, multiple surfaces, or a design-system decision: route to **product** (`leo-agentic-manager-product`), which runs the full product flow: `leo-ui-designer-reviewer` (visual-design completeness) → **confirmation gate** → `leo-ui-designer` (canvas spec) → `leo-ui-designer-reviewer` (canvas audit) → `leo-ui-designer-prototype-reviewer` (prototype usability, if a prototype artifact is built) → `leo-eng` (implementation) → `leo-eng-reviewer` (code review). Wait for the person's go-ahead before editing at tier L; also wait at the confirmation gate after design review.

## Confirmation gate after visual design review

After `leo-ui-designer-reviewer` completes the visual design review (findings on AI slop, token violations, contrast, touch targets, motion), **stop and ask the person for confirmation before proceeding** to design canvas or prototype:

- Present the review findings.
- Ask: "Proceed to design canvas and implementation, or revise the design first?"
- If the person says proceed → continue to step 2 (design canvas).
- If the person says revise → stop; do not edit code. Report findings and await instruction.

This gate applies at both tier M and tier L. Do not move from design review to prototype or code without it.

## Product flow (tier M/L)

The entry shell does not do refresh-ui work itself at tier M/L; it writes the brief and hands off to product:

1. **Visual design review** (`leo-ui-designer-reviewer`): current surface vs `DESIGN.md` → findings (AI slop, token violations, contrast, touch targets, motion)
2. **Confirmation gate** ← stop here; ask the person whether to proceed
3. **Design canvas** (`leo-ui-designer`): canvas spec for the surface being refreshed, grounded in `DESIGN.md` tokens
4. **Design canvas review** (`leo-ui-designer-reviewer`): canvas spec → audit report
5. **Prototype review** (`leo-ui-designer-prototype-reviewer`, tier L only): artifact + ledger → usability scores + findings
6. **Code** (`leo-eng`): implemented code per canvas spec
7. **Code review** (`leo-eng-reviewer`): convention + load-speed findings

Tier M skips step 5 (prototype); tier L runs all steps.

## Build DESIGN.md if missing

If `DESIGN.md` is missing for the surface:

1. Route to product (`leo-agentic-manager-product`).
2. `leo-ui-designer` builds the DESIGN.md: color palette (oklch), typography stack (self-hosted Newsreader + system mono), radii, spacing, motion, component tokens.
3. `leo-ui-designer-reviewer` audits the DESIGN.md for consistency and completeness.
4. Only then proceed with the refresh-ui sizing above.

## Consent boundary

This skill edits source files only; it does not commit, push, or deploy. Ask before opening a PR or pushing to origin/main.

## Report, in this order

1. Status line first: `DONE`, `DONE_WITH_CONCERNS`, `BLOCKED` or `NEEDS_CONTEXT`, one line of why when not `DONE`, opening with the tier line.
2. Routing decision: direct (tier S) or handed to product, with the product skill name; DESIGN.md status (exists / built / missing).
3. Design review findings and confirmation gate outcome (proceeded / stopped for revision).
4. Files changed (if direct work at tier S).
5. Checks run: typecheck, build, lint and browser verification (desktop light, dark-mode toggle, mobile breakpoint).
6. Anything unverified or risky (for UI, what could not be exercised in a browser), and what was not built.
