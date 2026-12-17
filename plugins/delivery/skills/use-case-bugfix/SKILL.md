---
name: use-case-bugfix
description: Use when the person asks to fix or investigate a bug, a failing test, or unexpected behavior; request type = bugfix.
allowed-tools: ''
user-invocable: false
capabilities:
  inputs:
  outputs:
    - name: result
      type: string
      description: Result of the skill execution
  preconditions:
  effects:
    - asks_user: false
      writes_outside: false
  eval:
    pass_criteria:
      - Skill completes without error
      - Output matches expected format
    timeout: 60
---


# Request type: bugfix

A bugfix request proves something exists, is still used, or is gone, then fixes it at the root cause — never at the symptom.

## When to use

- The person reports a bug, a red test, or unexpected behavior.
- The ask is to investigate, prove, or fix something that is broken or regressed.

## Sizing and routing

- **Tier S** only when the exact edit is known and mechanical (one file, constant, wiring) and a test already red. One-line plan, edit directly, narrow checks, report.
- **Tier M** when one module/package is touched with a known approach: reproduce first, one failing test, one fix, verify; one coder run impersonated by default; reviewer pass only when the diff is risky.
- **Tier L** when the cause spans modules, needs research, or the fix touches schema/persisted shape/shared module: debug-bug-fix-verification for root-cause findings → wait for the person's go-ahead before editing → fix → debug-bug-fix-verification verification before completion → QA sign-off gate.

## Bugfix rules (apply at every tier)

- No fix without a root cause; reproduce it reliably before editing.
- Reduce to the smallest failing input before hunting the cause.
- Instrument each boundary once, run once, find the failing layer; trace a bad value backward to where it originates and fix it there.
- Test one hypothesis at a time; never stack fixes. After 3 failed fixes, stop and question the design.
- Remove temporary instrumentation before finishing.
- A red test is investigate-and-fix (does not wait for go-ahead); every other bugfix reports root-cause findings and waits for the go-ahead before editing code.

## Consent boundary

This skill edits source files only; it does not commit, push, or deploy. Ask before opening a PR or pushing to origin/main.

## Report, in this order

1. Status line first: `DONE`, `DONE_WITH_CONCERNS`, `BLOCKED` or `NEEDS_CONTEXT`, one line of why when not `DONE`, opening with the tier line.
2. Root-cause finding (the failing layer and where the bad value originates).
3. Files changed and the one failing test plus its fix.
4. Checks run: typecheck, lint, tests relevant to the fix.
5. Anything unverified or risky, and what was not fixed.
