# designing-ui

## designing-ui

# designing-ui (1.0.0)

Repo UI design skills: reusable UI/UX and design-system capabilities for building and reviewing designs.

Source: `./plugins/designing-ui`

## Skills (24)

- [`spec-canvas`](skills/spec-canvas.md) — Use when creating canvas component specs — slots, props, responsive behavior, variants and edge cases as a consumable document.
- [`agents-md-designing`](skills/agents-md-designing.md) — Use when writing AGENTS.md — the ordered read list for AI coding tools: rules, decision map, then relevant contracts.
- [`checks-components-designing`](skills/checks-components-designing.md) — Use when enforcing CMP-01 to CMP-04 — build only from contracted components, no new variants, no restyling, labelled new parts only.
- [`components-designing`](skills/components-designing.md) — Use when defining React/TypeScript components — each built only from tokens, typed props limited to contract variants, no className or style prop.
- [`contracts-designing`](skills/contracts-designing.md) — Use when writing per-component contracts — what it is, markup, variants, use for, never, where it lives, checked-by.
- [`decision-map-deciding`](skills/decision-map-deciding.md) — Use when building the decision map — contracts indexed by job ("Use | Instead"), regenerated from contracts, never hand-edited.
- [`harness-designing`](skills/harness-designing.md) — Use when running the design-system harness — headless browser checks at desktop and phone widths, scoring, failure output naming rule and file.
- [`design-system-rules`](skills/design-system-rules.md) — Use when writing screen-level rules — surfaces, titles, type, geometry, spacing, colour, elevation, states, motion, layout.
- [`templates-designing`](skills/templates-designing.md) — Use when defining whole-screen templates — list, detail, form — each built from components and carrying its own contract.
- [`tokens-designing`](skills/tokens-designing.md) — Use when defining semantic design tokens — the only place raw values live. Each name says what the value is for, not how it looks.
- [`triage-designing`](skills/triage-designing.md) — Use when routing-doing labelled new parts to triage — each labelled part reaches the design-system owner, who decides whether a component changes.
- [`template-building-ui`](skills/template-building-ui.md) — Use when designing canvas specs, UI motion, prototypes, journeys and UX rules (template entry). Designer hand: owns UI design work end to end. Designs in canvas first. Outputs template-agentic-design documents for the coder to implement; every output is audited by the design reviewer.
- [`ui-design-reviewer-template`](skills/ui-design-reviewer-template.md) — Use when running adversarial design reviews and critiques (template entry). Design-review hand: runs adversarial design reviews and critiques (rendered and usability lenses; the code lens is run by the code reviewer), scores screens, flows and prototypes with an adversarial stance, and outputs the designer audit reports. Sidecar oversight of the designer work — never downstream, never writes production code.
- [`prototype-builder-agent-soul`](skills/prototype-builder-agent-soul.md) — Use when building interactive prototype artifacts from canvas specs
- [`prototype-reviewer-agent-soul`](skills/prototype-reviewer-agent-soul.md) — Use when reviewing prototype artifacts — usability scoring
- [`ui-copy-rules`](skills/ui-copy-rules.md) — Use when writing or reviewing user-facing copy, translation/glossary content, and Italian copy: voice, tone and language conventions.
- [`reviewing-critique-ui`](skills/reviewing-critique-ui.md) — Use when running adversarial design reviews and critiques — scores screens, flows and prototypes with an adversarial stance.
- [`designing-ui`](skills/designing-ui.md) — Common knowledge for UI design and design-system work — references every skill in the plugin: canvas spec, motion, prototypes, journeys, UX rules, copy, critique review, and design system (tokens, components, templates, contracts, rules, harness, CMP checks, triage).
- [`ui-design-builder-agent-soul`](skills/ui-design-builder-agent-soul.md) — Use when designing UIs — visual design, canvas specs, motion, prototypes, journeys, UX, copy.
- [`ui-design-reviewer-agent-soul`](skills/ui-design-reviewer-agent-soul.md) — Use when reviewing UI designs — adversarial critique, scoring, design-system completeness.
- [`ui-motion-rules`](skills/ui-motion-rules.md) — Use when defining UI animation and motion — whether to animate, easing, duration, springs, press feedback, popovers, drawers, reduced motion.
- [`designing-prototype`](skills/designing-prototype.md) — Use when prototyping a page or feature from meeting notes or requirements as a decision aid.
- [`designing-journey-flow`](skills/designing-journey-flow.md) — Use when designing interaction flows — states, transitions, edge cases before implementation.
- [`ux-rules`](skills/ux-rules.md) — Use when defining user-facing forms, entity add/edit/remove flows, empty states, destructive actions, info callouts, validation and submit buttons.

## Agents (4)

- [`prototype-builder`](agents/prototype-builder.md) — Prototype-builder agent: builds interactive prototype artifacts from a canvas spec or requirements, scripted for heuristic review — the flows and states that make Nielsen's behavioural heuristics judgeable. Throwaway artifact code, never production code.
- [`prototype-reviewer`](agents/prototype-reviewer.md) — Prototype-review agent: exercises interactive prototype artifacts and owns the whole usability score when a prototype exists — the rendered lens judged through the real states, plus Nielsen's behavioural heuristics and observable interaction behaviour. Judges the exercised prototype, never canvas boards; never judges code.
- [`ui-design-builder`](agents/ui-design-builder.md) — UI designer builder — lean agent: canvas specs, UI motion, prototypes, journeys, UX rules, copy. Delegates to tool adapter (claude-code, open-code).
- [`ui-design-reviewer`](agents/ui-design-reviewer.md) — UI design reviewer — lean agent: adversarial critique, scoring, design-system completeness, CMP-01 to CMP-04, triage routing-doing. Delegates to tool adapter (claude-code, open-code).


---

## Plugin: `designing-ui`

**24 skill(s):**

- [`spec-canvas`](skills/spec-canvas.md)
- [`agents-md-designing`](skills/agents-md-designing.md)
- [`checks-components-designing`](skills/checks-components-designing.md)
- [`components-designing`](skills/components-designing.md)
- [`contracts-designing`](skills/contracts-designing.md)
- [`decision-map-deciding`](skills/decision-map-deciding.md)
- [`harness-designing`](skills/harness-designing.md)
- [`design-system-rules`](skills/design-system-rules.md)
- [`templates-designing`](skills/templates-designing.md)
- [`tokens-designing`](skills/tokens-designing.md)
- [`triage-designing`](skills/triage-designing.md)
- [`prototype-builder-agent-soul`](skills/prototype-builder-agent-soul.md)
- [`prototype-reviewer-agent-soul`](skills/prototype-reviewer-agent-soul.md)
- [`ui-copy-rules`](skills/ui-copy-rules.md)
- [`reviewing-critique-ui`](skills/reviewing-critique-ui.md)
- [`designing-ui`](skills/designing-ui.md)
- [`ui-design-builder-agent-soul`](skills/ui-design-builder-agent-soul.md)
- [`template-building-ui`](skills/template-building-ui.md)
- [`ui-design-reviewer-agent-soul`](skills/ui-design-reviewer-agent-soul.md)
- [`ui-design-reviewer-template`](skills/ui-design-reviewer-template.md)
- [`ui-motion-rules`](skills/ui-motion-rules.md)
- [`designing-prototype`](skills/designing-prototype.md)
- [`designing-journey-flow`](skills/designing-journey-flow.md)
- [`ux-rules`](skills/ux-rules.md)
