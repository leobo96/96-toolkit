---
name: leo-use-case-refactor
description: Use when the person asks to improve existing code, restructure, rename internals, or clean up without adding a capability and without anything being broken; request type = refactor.
allowed-tools: ''
user-invocable: false
capabilities:
  inputs:
  outputs:
    - name: result
      type: string
      description: Result of the skill execution
  preconditions:
    - skill: leo-eng-reviewer
      reason: References leo-eng-reviewer in skill body
    - skill: leo-agentic-manager-product
      reason: References leo-agentic-manager-product in skill body
    - skill: leo-eng
      reason: References leo-eng in skill body
    - skill: leo-agentic-manager-product-request-refactor
      reason: References leo-agentic-manager-product-request-refactor in skill body
  effects:
    - asks_user: false
      writes_outside: false
  eval:
    pass_criteria:
      - Skill completes without error
      - Output matches expected format
    timeout: 60
---


# Request type: refactor

A refactor request changes how existing code is organized without adding user-facing behavior and without fixing a defect.

## When to use

- "clean up this module", "restructure this file", "rename internals", "extract this into a shared primitive".
- No new endpoint, screen, schema, or external dependency; no bug being fixed.
- The change is internal only — behavior stays the same.

## Sizing

- **Tier S** — three files or fewer, one module, no new abstraction, exact edit known. One-line plan, edit directly, run narrow checks, report.
- **Tier M** — one module/package with a known approach, no open design question. 5-bullet plan, one coder run, reviewer pass only when the diff is risky.
- **Tier L** — open design question, spans modules, or changes shared abstractions: route to product via `leo-agentic-manager-product-request-refactor`.

## Routing

Any refactor that requires design decisions or coding beyond tier S mechanical edits goes to **product** (`leo-agentic-manager-product`), which orchestrates it through `leo-eng` (coder) and `leo-eng-reviewer`. The entry shell does not do the refactor work itself; it sizes, writes the brief, and hands off to product.

## Consent boundary

This skill edits source files only; it does not commit, push, or deploy. Ask before opening a PR or pushing to origin/main.

## Report, in this order

1. Status line first: `DONE`, `DONE_WITH_CONCERNS`, `BLOCKED` or `NEEDS_CONTEXT`, one line of why when not `DONE`, opening with the tier line.
2. Routing decision: direct (tier S) or handed to product, with the product skill name.
3. Files changed (if direct work).
4. Checks run and any reviewer findings.
5. Anything unverified or risky, and what was not changed.
