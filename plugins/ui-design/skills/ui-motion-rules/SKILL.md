---
name: ui-motion-rules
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

- Never write CSS animation code or production code. How motion is built lives in the frontend craft rules.
- Motion tokens reference design-system tokens where applicable. The numbers below apply only where the project has none.

### Whether to animate

| How often it happens | Motion |
|---|---|
| Keyboard-initiated, or 100+ times a day | none |
| Occasional (modal, drawer, menu) | standard, under 300 ms |
| Rare or first time (onboarding, success) | may be richer |

Motion has to answer a question: where did this come from, did my action register, what caused what. Otherwise cut it. Marketing pages may run longer than product UI.

### Easing and duration

- Entering or leaving: ease-out. Moving or resizing on screen: ease-in-out. Hover and colour: ease. Constant motion only: linear. Ease-in only as a short exit a token or an approved design choice asks for.
- Hover and press 100-150 ms. Tooltips and popovers 150-250 ms. Modals, drawers and toasts 200-300 ms. Pages 300-400 ms.
- Exits run 20-30% shorter and travel less than entrances. Elements that move together share duration and easing.

### Shape of the motion

- Enter from scale 0.95 with opacity, never from 0. Popovers, menus and tooltips grow from their trigger; dialogs stay centred.
- Drag and other gesture-driven motion uses a spring with little or no bounce. A quick flick dismisses even below the distance threshold.
- Press feedback is a scale of about 0.97, skipped on very frequent controls.
- Nothing already resting on the first paint plays an entrance, unless the entrance is the point.
- Reduced motion: remove movement and scale. A short fade may stay when it carries the state change.

## DESIGN.md gate

Before work, run the `model-designing` gate: P0 means stop, never design on a guess. Your part: `motion` and the reduced-motion rule. Durations and easing are tokens. A deviation from a token or rule is a finding or a recorded decision, never a quiet change.
