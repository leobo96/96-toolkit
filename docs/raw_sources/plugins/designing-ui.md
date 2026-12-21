# designing-ui (1.0.0)

Repo UI design skills: reusable UI/UX and design-system capabilities for building and reviewing designs.

Source: `./plugins/designing-ui`

## Skills (24)

- [`spec-canvas`](skills/spec-canvas/) — Use when creating canvas component specs — slots, props, responsive behavior, variants and edge cases as a consumable document.
- [`agents-md-designing`](skills/agents-md-designing/) — Use when writing AGENTS.md — the ordered read list for AI coding tools: rules, decision map, then relevant contracts.
- [`checks-components-designing`](skills/checks-components-designing/) — Use when enforcing CMP-01 to CMP-04 — build only from contracted components, no new variants, no restyling, labelled new parts only.
- [`components-designing`](skills/components-designing/) — Use when defining React/TypeScript components — each built only from tokens, typed props limited to contract variants, no className or style prop.
- [`contracts-designing`](skills/contracts-designing/) — Use when writing per-component contracts — what it is, markup, variants, use for, never, where it lives, checked-by.
- [`decision-map-deciding`](skills/decision-map-deciding/) — Use when building the decision map — contracts indexed by job ("Use | Instead"), regenerated from contracts, never hand-edited.
- [`harness-designing`](skills/harness-designing/) — Use when running the design-system harness — headless browser checks at desktop and phone widths, scoring, failure output naming rule and file.
- [`design-system-rules`](skills/design-system-rules/) — Use when writing screen-level rules — surfaces, titles, type, geometry, spacing, colour, elevation, states, motion, layout.
- [`templates-designing`](skills/templates-designing/) — Use when defining whole-screen templates — list, detail, form — each built from components and carrying its own contract.
- [`tokens-designing`](skills/tokens-designing/) — Use when defining semantic design tokens — the only place raw values live. Each name says what the value is for, not how it looks.
- [`triage-designing`](skills/triage-designing/) — Use when routing-doing labelled new parts to triage — each labelled part reaches the design-system owner, who decides whether a component changes.
- [`template-building-ui`](skills/template-building-ui/) — Use when designing canvas specs, UI motion, prototypes, journeys and UX rules (template entry). Designer hand: owns UI design work end to end. Designs in canvas first. Outputs template-agentic-design documents for the coder to implement; every output is audited by the design reviewer.
- [`ui-design-reviewer-template`](skills/ui-design-reviewer-template/) — Use when running adversarial design reviews and critiques (template entry). Design-review hand: runs adversarial design reviews and critiques (rendered and usability lenses; the code lens is run by the code reviewer), scores screens, flows and prototypes with an adversarial stance, and outputs the designer audit reports. Sidecar oversight of the designer work — never downstream, never writes production code.
- [`prototype-builder-agent-soul`](skills/prototype-builder-agent-soul/) — Use when building interactive prototype artifacts from canvas specs
- [`prototype-reviewer-agent-soul`](skills/prototype-reviewer-agent-soul/) — Use when reviewing prototype artifacts — usability scoring
- [`ui-copy-rules`](skills/ui-copy-rules/) — Use when writing or reviewing user-facing copy, translation/glossary content, and Italian copy: voice, tone and language conventions.
- [`reviewing-critique-ui`](skills/reviewing-critique-ui/) — Use when running adversarial design reviews and critiques — scores screens, flows and prototypes with an adversarial stance.
- [`designing-ui`](skills/designing-ui/) — Common knowledge for UI design and design-system work — references every skill in the plugin: canvas spec, motion, prototypes, journeys, UX rules, copy, critique review, and design system (tokens, components, templates, contracts, rules, harness, CMP checks, triage).
- [`ui-design-builder-agent-soul`](skills/ui-design-builder-agent-soul/) — Use when designing UIs — visual design, canvas specs, motion, prototypes, journeys, UX, copy.
- [`ui-design-reviewer-agent-soul`](skills/ui-design-reviewer-agent-soul/) — Use when reviewing UI designs — adversarial critique, scoring, design-system completeness.
- [`ui-motion-rules`](skills/ui-motion-rules/) — Use when defining UI animation and motion — whether to animate, easing, duration, springs, press feedback, popovers, drawers, reduced motion.
- [`designing-prototype`](skills/designing-prototype/) — Use when prototyping a page or feature from meeting notes or requirements as a decision aid.
- [`designing-journey-flow`](skills/designing-journey-flow/) — Use when designing interaction flows — states, transitions, edge cases before implementation.
- [`ux-rules`](skills/ux-rules/) — Use when defining user-facing forms, entity add/edit/remove flows, empty states, destructive actions, info callouts, validation and submit buttons.

## Agents (4)

- [`prototype-builder`](agents/prototype-builder.md) — Prototype-builder agent: builds interactive prototype artifacts from a canvas spec or requirements, scripted for heuristic review — the flows and states that make Nielsen's behavioural heuristics judgeable. Throwaway artifact code, never production code.
- [`prototype-reviewer`](agents/prototype-reviewer.md) — Prototype-review agent: exercises interactive prototype artifacts and owns the whole usability score when a prototype exists — the rendered lens judged through the real states, plus Nielsen's behavioural heuristics and observable interaction behaviour. Judges the exercised prototype, never canvas boards; never judges code.
- [`ui-design-builder`](agents/ui-design-builder.md) — UI designer builder — lean agent: canvas specs, UI motion, prototypes, journeys, UX rules, copy. Delegates to tool adapter (claude-code, open-code).
- [`ui-design-reviewer`](agents/ui-design-reviewer.md) — UI design reviewer — lean agent: adversarial critique, scoring, design-system completeness, CMP-01 to CMP-04, triage routing-doing. Delegates to tool adapter (claude-code, open-code).
