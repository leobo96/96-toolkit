---
name: leo-ui-motion-rules
description: Use when defining UI animation and motion — whether to animate, easing, duration, springs, press feedback, popovers, drawers, reduced motion.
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

# UI motion rules

Defines motion behavior for UI components and transitions.

## Output shape

Deliver motion rules covering:

1. **Whether to animate** — which interactions get motion, which don't
2. **Easing and duration** — easing curves and timing per animation type
3. **Springs** — spring physics for gesture-driven motion
4. **Press feedback** — tactile response on tap/click
5. **Popovers and drawers** — enter/exit motion for overlays
6. **Performance** — GPU-accelerated properties only, reduced-motion support

## Rules

- Never write CSS animation code or production code
- Motion tokens reference design-system tokens where applicable
- Respect `prefers-reduced-motion`

## DESIGN.md gate

Before work, run the `leo-design-md-model` gate: P0 means stop, never design on a guess. Your part: `motion` and the reduced-motion rule. Durations and easing are tokens. A deviation from a token or rule is a finding or a recorded decision, never a quiet change.
