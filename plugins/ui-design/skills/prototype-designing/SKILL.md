---
name: prototype-designing
description: Use when prototyping a page or feature from meeting notes or requirements as a decision aid.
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

# UI prototype design

**References first.** Do not design until the gate of the `design-repository` dependency has passed: references from Mobbin and from Refero, searched and recorded.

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

## Variant rules

The builder follows these; the reviewer checks each one except the last, which happens after review.

- **Baseline first.** When the piece exists, variant 1 is the current one, unchanged.
- **Named axis.** Three variants by default, five at most. Each has a name for its direction and one axis it moves (layout, density, hierarchy, motion, interaction model). Two that differ only in colour or copy are one variant.
- **Same craft, real material.** Real tokens and components, content that breaks the layout (longest name, two-line title, many rows, empty), every control working or declared as a placeholder in the mechanics ledger.
- **Production untouched.** A prototype lives in its own throwaway surface that nothing imports.
- **Switching.** Keys `1-N` and the arrows switch, `R` replays entrances, `?v=` keeps the choice on reload where the host exposes the URL. Keys are ignored while focus is in a field. The switcher looks the same in every project and never covers the work.
- **Decision, then teardown.** Write what was chosen, its values and why each other variant lost. Then delete any throwaway route or folder left in a repo.

## DESIGN.md gate

Before work, run the `model-designing` gate: P0 means stop, never design on a guess. Your part: tokens and components. Use token names, not raw values, in the prototype. A deviation from a token or rule is a finding or a recorded decision, never a quiet change.
