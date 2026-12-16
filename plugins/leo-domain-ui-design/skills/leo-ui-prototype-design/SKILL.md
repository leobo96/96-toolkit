---
name: leo-ui-prototype-design
description: Use when prototyping a page or feature from meeting notes or requirements as a decision aid.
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

# UI prototype design

Prototypes a page or feature from meeting notes or requirements as a decision aid.

## Output shape

Deliver a prototype document with:

1. **Screen layout** — key surfaces and their arrangement
2. **Interaction flow** — states and transitions
3. **Variant controls** — which variants are shown and how to switch
4. **Vote loop** — how stakeholders provide feedback on variants

## Rules

- Never write production code
- The prototype is a decision aid, not implementation
- Reference design-system tokens for surfaces and components

## DESIGN.md gate

Before work, run the `leo-design-md-model` gate: P0 means stop, never design on a guess. Your part: tokens and components. Use token names, not raw values, in the prototype. A deviation from a token or rule is a finding or a recorded decision, never a quiet change.
