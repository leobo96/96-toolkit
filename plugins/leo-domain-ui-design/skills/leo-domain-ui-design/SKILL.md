---
name: leo-domain-ui-design
description: Common knowledge for UI design and design-system work — references every skill in the plugin: canvas spec, motion, prototypes, journeys, UX rules, copy, critique review, and design system (tokens, components, templates, contracts, rules, harness, CMP checks, triage).
user-invocable: false
capabilities:
  inputs:
  outputs:
    - name: result
      type: string
      description: Result of the skill execution
  preconditions:
    - skill: leo-design-system-rules
      reason: References leo-design-system-rules in skill body
    - skill: leo-design-system-agents-md
      reason: References leo-design-system-agents-md in skill body
    - skill: leo-design-system-harness
      reason: References leo-design-system-harness in skill body
    - skill: leo-ui-copy-rules
      reason: References leo-ui-copy-rules in skill body
    - skill: leo-ui-prototype-design
      reason: References leo-ui-prototype-design in skill body
    - skill: leo-design-system-decision-map
      reason: References leo-design-system-decision-map in skill body
    - skill: leo-design-system-triage
      reason: References leo-design-system-triage in skill body
    - skill: leo-design-system-contracts
      reason: References leo-design-system-contracts in skill body
    - skill: leo-design-system-components
      reason: References leo-design-system-components in skill body
    - skill: leo-ux-rules
      reason: References leo-ux-rules in skill body
    - skill: leo-ui-motion-rules
      reason: References leo-ui-motion-rules in skill body
    - skill: leo-canvas-spec
      reason: References leo-canvas-spec in skill body
    - skill: leo-ui-critique-review
      reason: References leo-ui-critique-review in skill body
    - skill: leo-design-system-tokens
      reason: References leo-design-system-tokens in skill body
    - skill: leo-design-system-templates
      reason: References leo-design-system-templates in skill body
    - skill: leo-design-system-cmp-checks
      reason: References leo-design-system-cmp-checks in skill body
    - skill: leo-user-journey-flow-design
      reason: References leo-user-journey-flow-design in skill body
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

- `leo-canvas-spec` — Slots, props, responsive behavior, variants and edge cases as a consumable canvas spec.
- `leo-ui-motion-rules` — Whether to animate, easing and duration, springs, press feedback, popovers, drawers, performance and reduced motion.
- `leo-ui-prototype-design` — Prototype a page or feature from meeting notes or requirements as a decision aid.
- `leo-user-journey-flow-design` — Interaction flows (states, transitions, edge cases) before implementation.
- `leo-ux-rules` — User-facing forms, entity add/edit/remove flows, empty states, destructive actions, info callouts, validation and submit buttons, scroll-spy navigation.
- `leo-ui-copy-rules` — Writing or reviewing user-facing copy, translation/glossary content, and Italian copy: voice, tone and language conventions.
- `leo-ui-critique-review` — Adversarial critique and scoring of visual designs.

## Design-system skills

- `leo-design-system-tokens` — Semantic token file, one place for raw values.
- `leo-design-system-components` — React/TS components built only from tokens, typed props limited to contract variants.
- `leo-design-system-templates` — Whole-screen templates (list, detail, form), each with its own contract.
- `leo-design-system-contracts` — Per-component contract: what it is, markup, variants, use for, never, where it lives, checked-by.
- `leo-design-system-rules` — Screen-level rules: surfaces, titles, type, geometry, spacing, colour, elevation, states, motion, layout.
- `leo-design-system-decision-map` — Contracts indexed by job ("Use | Instead"), regenerated from contracts.
- `leo-design-system-agents-md` — AGENTS.md ordered read list for AI coding tools.
- `leo-design-system-harness` — Headless browser checks at desktop and phone widths, scoring, failure output.
- `leo-design-system-cmp-checks` — CMP-01 to CMP-04 enforcement.
- `leo-design-system-triage` — Labelled new-part routing to triage.
- `leo-design-md-model` (in `leo-domain-visual`) — the DESIGN.md model and its compliance gate, shared by every skill here.

## Rules

- Before any design or review: run the `leo-design-md-model` gate (exists, not a placeholder, follows the model). P0 means close the gaps first.
- Never write production code directly; emit design documents consumed through the tool adapter.
- Design decisions about which tokens exist and why are recorded in `DESIGN.md`; `tokens.css` holds the values only.
