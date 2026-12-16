---
name: leo-design-system-components
description: Use when defining React/TypeScript components — each built only from tokens, typed props limited to contract variants, no className or style prop.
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

# Design-system components

Each component answers one question and nothing is written twice. Built only from tokens; no `className` or `style` prop; props limited to contract variants.

## Output shape

One React component per contract in `src/components/`.

## Rules

- Built only from tokens — no raw colour, spacing or type values inside a component
- No `className` prop and no `style` prop on any component
- Props list only the variants its contract has
- One component per contract; each contract names its component and the checks that enforce it

## DESIGN.md gate

Before work, run the `leo-design-md-model` gate: P0 means stop, never design on a guess. Your part: `components`. Build only from its fields; one home per component. A deviation from a token or rule is a finding or a recorded decision, never a quiet change.
