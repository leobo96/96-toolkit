---
name: leo-design-system-contracts
description: Use when writing per-component contracts — what it is, markup, variants, use for, never, where it lives, checked-by.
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

# Design-system contracts

A component's code says how it looks. Its contract says when to use it and what never to do with it.

## Output shape

One contract file per component in `contracts/`.

## Rules

- Every contract has the same parts: what it is, markup, variants, use for, never, where it lives, checked-by
- Each contract is under 2 KB
- Each "never" line names the check that catches it, or says "no check yet"

## DESIGN.md gate

Before work, run the `leo-design-md-model` gate: P0 means stop, never design on a guess. Your part: `components`. A contract matches the component's entry and names its token fields. A deviation from a token or rule is a finding or a recorded decision, never a quiet change.
