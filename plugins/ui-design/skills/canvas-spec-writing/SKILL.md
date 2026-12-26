---
name: canvas-spec-writing
description: Use when creating canvas component specs — slots, props, responsive behavior, variants and edge cases as a consumable document.
user-invocable: false
capabilities:
  inputs:
  outputs:
    - name: result
      type: string
      description: Result of the skill execution
  preconditions:
    - skill: design-repository
      reason: No design before Mobbin and Refero references
  effects:
    - asks_user: false
      writes_outside: false
  eval:
    pass_criteria:
      - Skill completes without error
      - Output matches expected format
    timeout: 60
---

# Canvas spec

**References first.** Do not design until the gate of the `design-repository` dependency has passed: references from Mobbin and from Refero, searched and recorded.

Canvas component specs define slots, props, responsive behavior, variants and edge cases as a consumable document that an implementation skill can build from.

## Output shape

Deliver a canvas spec document with:

1. **Slots** — named slot areas and what content goes in each
2. **Props** — typed props, default values, variant constraints
3. **Responsive behavior** — how the component changes at each breakpoint
4. **Variants** — all variant combinations and their visual treatment
5. **Edge cases** — empty, loading, error, disabled, overflow states

## Rules

- Never write React components or production code
- The spec is consumable by a coder for implementation
- Each variant maps to a design-system token where applicable

## DESIGN.md gate

Before work, run the `model-designing` gate: P0 means stop, never design on a guess. Your part: tokens and components. The spec names token fields, never raw values. A deviation from a token or rule is a finding or a recorded decision, never a quiet change.
