---
name: leo-use-case-docs-consistency-audit
description: Use when the person asks to audit docs for stale, conflicting, or duplicated content, or to check that docs and code agree; request type = docs consistency audit.
allowed-tools: ''
user-invocable: false
capabilities:
  inputs:
  outputs:
    - name: result
      type: string
      description: Result of the skill execution
  preconditions:
    - skill: leo-agentic-librarian
      reason: References leo-agentic-librarian in skill body
    - skill: leo-docs-governance
      reason: References leo-docs-governance in skill body
  effects:
    - asks_user: false
      writes_outside: false
  eval:
    pass_criteria:
      - Skill completes without error
      - Output matches expected format
    timeout: 60
---


# Request type: docs consistency audit

A docs consistency audit request examines documentation for staleness, conflicts, duplication, and agreement with code — then proposes or applies updates.

## When to use

- "audit all docs looking for stale or conflicting content and update".
- "check that docs and code agree".
- "this file seems a duplicate and worse written file".

## Sizing

- **Tier S** — read-only audit of one doc or folder, one-line findings.
- **Tier M** — audit across docs/ and .docs/, propose updates, no structural moves.
- **Tier L** — cross-repo docs audit with consolidation, moves, or template changes; plan first.

## Routing

Docs live in `docs/raw_sources/` as source of truth. Route to `leo-agentic-librarian` (builder/reviewer) and `leo-docs-governance`. No design or coding of product surfaces, so this does not route to product.

## Consent boundary

This skill reads docs and proposes updates; it does not commit, push, or deploy. Ask before moving, deleting, or publishing docs to the wiki.

## Report, in this order

1. Status line first: `DONE`, `DONE_WITH_CONCERNS`, `BLOCKED` or `NEEDS_CONTEXT`, one line of why when not `DONE`, opening with the tier line.
2. Findings: stale, conflicting, or duplicated docs with paths.
3. Docs that agree or disagree with code.
4. Proposed updates and files that would change.
5. Anything unverified or risky.
