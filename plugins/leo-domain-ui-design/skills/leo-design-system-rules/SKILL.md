---
name: leo-design-system-rules
description: Use when writing screen-level rules — surfaces, titles, type, geometry, spacing, colour, elevation, states, motion, layout.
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

# Design-system rules

Contracts cannot say how components sit together, so the screen rules do. Every answer is a number, token or named component.

## Output shape

`rules.md` covers: Surfaces, Titles, Type, Geometry, Spacing, Colour, Elevation, States, Motion, Layout.

## Rules

- Every rule answer is a number, token, or named component — never a vague descriptor
- Rules cover whole screens, not individual components

## DESIGN.md gate

Before work, run the `leo-design-md-model` gate: P0 means stop, never design on a guess. Your part: `rules` and `responsive`. Each rule is one `R-` id and one checkable sentence. A deviation from a token or rule is a finding or a recorded decision, never a quiet change.
