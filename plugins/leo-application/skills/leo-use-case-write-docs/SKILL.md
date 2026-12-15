---
name: leo-use-case-write-docs
description: Use when the person asks to write documentation for a change, decision, or feature, saved as source of truth; request type = write docs.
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
    - writes_file: true
      paths:
        - <skill-specific>
      reason: Skill description indicates writing or creating content
    - asks_user: false
      writes_outside: false
  eval:
    pass_criteria:
      - Skill completes without error
      - Output matches expected format
    timeout: 60
---


# Request type: write docs

A write-docs request produces documentation — a design doc, decision record, or feature note — saved in `docs/raw_sources/` as the source of truth.

## When to use

- Document how adapters work after a PR.
- Write a decision record for an architecture choice.
- Capture how a feature works for future maintainers.

## Sizing

- **Tier S** — one page, no cross-references, from known facts.
- **Tier M** — multiple pages or pages that cite skills, registry entries, or other docs.
- **Tier L** — a docs set that must be curated into the wiki or linked from multiple skills; plan first.

## Routing

Handled by the entry shell (you) with `leo-agentic-librarian` (builder) and `leo-docs-governance`. Docs live in `docs/raw_sources/` first; the curate-wiki process publishes them. No design or coding of product surfaces, so this does not route to product.

## Consent boundary

This skill writes doc files only; it does not commit, push, or deploy. Ask before publishing to the wiki or linking docs from skills.

## Report, in this order

1. Status line first: `DONE`, `DONE_WITH_CONCERNS`, `BLOCKED` or `NEEDS_CONTEXT`, one line of why when not `DONE`, opening with the tier line.
2. Docs written: paths and source-of-truth location.
3. Governance: saved in `docs/raw_sources/`, wiki curation pending or applied.
4. Anything unverified or risky.
