---
name: tokens-designing
description: Use when defining semantic design tokens — the only place raw values live. Each name says what the value is for, not how it looks.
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

# Design-system tokens

**References first.** Do not design until the gate of the `design-repository` dependency has passed: references from Mobbin and from Refero, searched and recorded.

Tokens hold every raw value in one place. A screen asks for a job (`--critical`, `--type-title`), never a look (`red`, `24px`).

## Output shape

Deliver `tokens.css` with sections: Colour, Spacing, Type, Other (elevation, border radius, motion, state colours).

## Rules

- Every raw value lives in tokens and nowhere else
- Token names describe purpose, not appearance (`--critical` not `--red`)
- Design decisions about which tokens exist and why are recorded in `DESIGN.md`; `tokens.css` holds values only
- One word in code, contract and Figma for every name a screen uses

## DESIGN.md gate

Before work, run the `model-designing` gate: P0 means stop, never design on a guess. Your part: the frontmatter token groups. Tokens are fields, never comments, referenced as `{group.key}`; the sync and check commands exist. A deviation from a token or rule is a finding or a recorded decision, never a quiet change.
