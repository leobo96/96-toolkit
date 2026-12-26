---
name: ui-design-rules
description: "Use when starting UI design or design-system work and you need the map of every skill in the plugin: canvas spec, motion, prototypes, journeys, UX rules, copy, critique review, and design system (tokens, components, templates, contracts, rules, harness, CMP checks, triage)."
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
    - skill: design-system-authoring
      reason: References design-system-authoring in skill body
    - skill: ui-copy-rules
      reason: References ui-copy-rules in skill body
    - skill: prototype-designing
      reason: References prototype-designing in skill body
    - skill: ux-rules
      reason: References ux-rules in skill body
    - skill: ui-motion-rules
      reason: References ui-motion-rules in skill body
    - skill: canvas-spec-writing
      reason: References canvas-spec-writing in skill body
    - skill: ui-critiquing
      reason: References ui-critiquing in skill body
    - skill: journey-flow-designing
      reason: References journey-flow-designing in skill body
  effects:
    - asks_user: false
      writes_outside: false
  eval:
    pass_criteria:
      - Skill completes without error
      - Output matches expected format
    timeout: 60
---


# UI design — common knowledge

**References first.** Do not design until the gate of the `design-repository` dependency has passed: references from Mobbin and from Refero, searched and recorded.

This skill is the shared knowledge base for both the builder and reviewer agents. It references every capability skill in the plugin. No skills are loaded by default — each agent loads only what it needs through its soul.

## Capability skills

- `canvas-spec-writing` — Slots, props, responsive behavior, variants and edge cases as a consumable canvas spec.
- `ui-motion-rules` — Whether to animate, easing and duration, springs, press feedback, popovers, drawers, performance and reduced motion.
- `prototype-designing` — Prototype a page or feature from meeting notes or requirements as a decision aid.
- `journey-flow-designing` — Interaction flows (states, transitions, edge cases) before implementation.
- `ux-rules` — User-facing forms, entity add/edit/remove flows, empty states, destructive actions, info callouts, validation and submit buttons, scroll-spy navigation.
- `ui-copy-rules` — Writing or reviewing user-facing copy, translation/glossary content, and Italian copy: voice, tone and language conventions.
- `ui-critiquing` — Adversarial critique and scoring of visual designs.

## Design-system skills

- `design-system-authoring` — tokens, components, contracts, templates, screen rules, decision map, AGENTS.md, harness, component checks and new-part triage.
- `model-designing` (in `visual`) — the DESIGN.md model and its compliance gate, shared by every skill here.

## Rules

- Before any design or review: run the `model-designing` gate (exists, not a placeholder, follows the model). P0 means close the gaps first.
- Never write production code directly; emit design documents consumed through the tool adapter.
- Design decisions about which tokens exist and why are recorded in `DESIGN.md`; `tokens.css` holds the values only.
