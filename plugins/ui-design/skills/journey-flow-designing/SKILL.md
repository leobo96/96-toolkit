---
name: journey-flow-designing
description: Use when designing interaction flows — states, transitions, edge cases before implementation.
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

# User journey flow design

**References first.** Do not design until the gate of the `design-repository` dependency has passed: references from Mobbin and from Refero, searched and recorded.

Designs interaction flows (states, transitions, edge cases) before implementation.

## Output shape

Deliver a flow document with:

1. **States** — all possible states of the interaction
2. **Transitions** — how the user moves between states
3. **Edge cases** — empty, error, loading, disabled, overflow behavior
4. **Onboarding** — first-time user flow if applicable

## Rules

- Never write production code
- Flow references design-system components and tokens
- Each edge case has a defined resolution
