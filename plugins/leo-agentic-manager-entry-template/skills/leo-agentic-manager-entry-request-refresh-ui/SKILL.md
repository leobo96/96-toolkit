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
- The stack and `DESIGN.md` already exist for the surface being changed.

## Sizing and routing

- **Tier S** when the edit is three files or fewer, one module, no new abstraction, and the exact change is known (token tweak, focus-ring fix, one surface's spacing). One-line plan, edit directly, run the narrow checks, report. If it renames or rewords anything a person sees, grep message files and UI specs for the old text and fix what you find — no reviewer runs at tier S.
- **Tier M** when one module/package is touched with a known approach and no open design question: route to **product** (`leo-agentic-manager-product`), which orchestrates `leo-ui-designer` (design review / visual spec) → `leo-eng` (implementation) → `leo-eng-reviewer` (convention check) when the diff is risky. No person go-ahead needed at tier M.
- **Tier L** when there is an open design question, multiple surfaces, or a design-system decision: route to **product** (`leo-agentic-manager-product`), which runs the full product flow: `leo-ui-designer-reviewer` (visual-design completeness) → `leo-ui-designer` (canvas spec) → `leo-ui-designer-reviewer` (canvas audit) → `leo-eng` (implementation) → `leo-eng-reviewer` (code review). Wait for the person's go-ahead before editing at tier L.

## Product flow (tier M/L)

The entry shell does not do refresh-ui work itself at tier M/L; it writes the brief and hands off to product:

1. **Visual-design completeness** (`leo-ui-designer-reviewer`): PRD + spec completeness bar → completeness verdict
2. **Design canvas** (`leo-ui-designer`): canvas spec for the surface being refreshed
3. **Design canvas review** (`leo-ui-designer-reviewer`): canvas spec → audit report
4. **Code** (`leo-eng`): implemented code per canvas spec
5. **Code review** (`leo-eng-reviewer`): convention + load-speed findings

Tier M skips step 1–2 (designer review only if a design question exists), tier L runs all steps.

## Consent boundary

This skill edits source files only; it does not commit, push, or deploy. Ask before opening a PR or pushing to origin/main.

## Report, in this order

1. Status line first: `DONE`, `DONE_WITH_CONCERNS`, `BLOCKED` or `NEEDS_CONTEXT`, one line of why when not `DONE`, opening with the tier line.
2. Routing decision: direct (tier S) or handed to product, with the product skill name.
3. Files changed (if direct work at tier S).
4. Checks run: typecheck, build, lint and browser verification (desktop light, dark-mode toggle, mobile breakpoint).
5. Anything unverified or risky (for UI, what could not be exercised in a browser), and what was not built.
