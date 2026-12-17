---
name: ui-design
description: Use when starting UI design or design-system work and you need the map of every skill in the plugin: canvas spec, motion, prototypes, journeys, UX rules, copy, critique review, and design system (tokens, components, templates, contracts, rules, harness, CMP checks, triage).
user-invocable: false
capabilities:
  inputs:
  outputs:
    - name: result
      type: string
      description: Result of the skill execution
  preconditions:
    - skill: design-system-rules
      reason: References design-system-rules in skill body
    - skill: design-system-agents-md
      reason: References design-system-agents-md in skill body
    - skill: design-system-harness
      reason: References design-system-harness in skill body
    - skill: ui-copy-rules
      reason: References ui-copy-rules in skill body
    - skill: ui-prototype-design
      reason: References ui-prototype-design in skill body
    - skill: design-system-decision-map
      reason: References design-system-decision-map in skill body
    - skill: design-system-triage
      reason: References design-system-triage in skill body
    - skill: design-system-contracts
      reason: References design-system-contracts in skill body
    - skill: design-system-components
      reason: References design-system-components in skill body
    - skill: ux-rules
      reason: References ux-rules in skill body
    - skill: ui-motion-rules
      reason: References ui-motion-rules in skill body
    - skill: canvas-spec
      reason: References canvas-spec in skill body
    - skill: ui-critique-review
      reason: References ui-critique-review in skill body
    - skill: design-system-tokens
      reason: References design-system-tokens in skill body
    - skill: design-system-templates
      reason: References design-system-templates in skill body
    - skill: design-system-cmp-checks
      reason: References design-system-cmp-checks in skill body
    - skill: user-journey-flow-design
      reason: References user-journey-flow-design in skill body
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

This skill is the shared knowledge base for both the builder and reviewer agents. It references every capability skill in the plugin. No skills are loaded by default — each agent loads only what it needs through its soul.

## Capability skills

- `canvas-spec` — Slots, props, responsive behavior, variants and edge cases as a consumable canvas spec.
- `ui-motion-rules` — Whether to animate, easing and duration, springs, press feedback, popovers, drawers, performance and reduced motion.
- `ui-prototype-design` — Prototype a page or feature from meeting notes or requirements as a decision aid.
- `user-journey-flow-design` — Interaction flows (states, transitions, edge cases) before implementation.
- `ux-rules` — User-facing forms, entity add/edit/remove flows, empty states, destructive actions, info callouts, validation and submit buttons, scroll-spy navigation.
- `ui-copy-rules` — Writing or reviewing user-facing copy, translation/glossary content, and Italian copy: voice, tone and language conventions.
- `ui-critique-review` — Adversarial critique and scoring of visual designs.

## Design-system skills

- `design-system-tokens` — Semantic token file, one place for raw values.
- `design-system-components` — React/TS components built only from tokens, typed props limited to contract variants.
- `design-system-templates` — Whole-screen templates (list, detail, form), each with its own contract.
- `design-system-contracts` — Per-component contract: what it is, markup, variants, use for, never, where it lives, checked-by.
- `design-system-rules` — Screen-level rules: surfaces, titles, type, geometry, spacing, colour, elevation, states, motion, layout.
- `design-system-decision-map` — Contracts indexed by job ("Use | Instead"), regenerated from contracts.
- `design-system-agents-md` — AGENTS.md ordered read list for AI coding tools.
- `design-system-harness` — Headless browser checks at desktop and phone widths, scoring, failure output.
- `design-system-cmp-checks` — CMP-01 to CMP-04 enforcement.
- `design-system-triage` — Labelled new-part routing to triage.
- `design-md-model` (in `visual`) — the DESIGN.md model and its compliance gate, shared by every skill here.

## Rules

- Before any design or review: run the `design-md-model` gate (exists, not a placeholder, follows the model). P0 means close the gaps first.
- Never write production code directly; emit design documents consumed through the tool adapter.
- Design decisions about which tokens exist and why are recorded in `DESIGN.md`; `tokens.css` holds the values only.
