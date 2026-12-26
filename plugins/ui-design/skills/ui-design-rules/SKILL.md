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
    - skill: design-system-rules
      reason: References design-system-rules in skill body
    - skill: agents-md-designing
      reason: References agents-md-designing in skill body
    - skill: harness-designing
      reason: References harness-designing in skill body
    - skill: ui-copy-rules
      reason: References ui-copy-rules in skill body
    - skill: prototype-designing
      reason: References prototype-designing in skill body
    - skill: decision-map-deciding
      reason: References decision-map-deciding in skill body
    - skill: triage-designing
      reason: References triage-designing in skill body
    - skill: contracts-designing
      reason: References contracts-designing in skill body
    - skill: components-designing
      reason: References components-designing in skill body
    - skill: ux-rules
      reason: References ux-rules in skill body
    - skill: ui-motion-rules
      reason: References ui-motion-rules in skill body
    - skill: canvas-spec-writing
      reason: References canvas-spec-writing in skill body
    - skill: ui-critiquing
      reason: References ui-critiquing in skill body
    - skill: tokens-designing
      reason: References tokens-designing in skill body
    - skill: templates-designing
      reason: References templates-designing in skill body
    - skill: checks-components-designing
      reason: References checks-components-designing in skill body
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

- `tokens-designing` — Semantic token file, one place for raw values.
- `components-designing` — React/TS components built only from tokens, typed props limited to contract variants.
- `templates-designing` — Whole-screen templates (list, detail, form), each with its own contract.
- `contracts-designing` — Per-component contract: what it is, markup, variants, use for, never, where it lives, checked-by.
- `design-system-rules` — Screen-level rules: surfaces, titles, type, geometry, spacing, colour, elevation, states, motion, layout.
- `decision-map-deciding` — Contracts indexed by job ("Use | Instead"), regenerated from contracts.
- `agents-md-designing` — AGENTS.md ordered read list for AI coding tools.
- `harness-designing` — Headless browser checks at desktop and phone widths, scoring, failure output.
- `checks-components-designing` — CMP-01 to CMP-04 enforcement.
- `triage-designing` — Labelled new-part routing-doing to triage.
- `model-designing` (in `visual`) — the DESIGN.md model and its compliance gate, shared by every skill here.

## Rules

- Before any design or review: run the `model-designing` gate (exists, not a placeholder, follows the model). P0 means close the gaps first.
- Never write production code directly; emit design documents consumed through the tool adapter.
- Design decisions about which tokens exist and why are recorded in `DESIGN.md`; `tokens.css` holds the values only.
