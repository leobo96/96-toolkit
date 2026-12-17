# ui-design

## ui-design

# ui-design (1.0.0)

Repo UI design skills: reusable UI/UX and design-system capabilities for building and reviewing designs.

Source: `./plugins/ui-design`

## Skills (24)

- [`canvas-spec`](skills/canvas-spec.md) — Use when creating canvas component specs — slots, props, responsive behavior, variants and edge cases as a consumable document.
- [`design-system-agents-md`](skills/design-system-agents-md.md) — Use when writing AGENTS.md — the ordered read list for AI coding tools: rules, decision map, then relevant contracts.
- [`design-system-cmp-checks`](skills/design-system-cmp-checks.md) — Use when enforcing CMP-01 to CMP-04 — build only from contracted components, no new variants, no restyling, labelled new parts only.
- [`design-system-components`](skills/design-system-components.md) — Use when defining React/TypeScript components — each built only from tokens, typed props limited to contract variants, no className or style prop.
- [`design-system-contracts`](skills/design-system-contracts.md) — Use when writing per-component contracts — what it is, markup, variants, use for, never, where it lives, checked-by.
- [`design-system-decision-map`](skills/design-system-decision-map.md) — Use when building the decision map — contracts indexed by job ("Use | Instead"), regenerated from contracts, never hand-edited.
- [`design-system-harness`](skills/design-system-harness.md) — Use when running the design-system harness — headless browser checks at desktop and phone widths, scoring, failure output naming rule and file.
- [`design-system-rules`](skills/design-system-rules.md) — Use when writing screen-level rules — surfaces, titles, type, geometry, spacing, colour, elevation, states, motion, layout.
- [`design-system-templates`](skills/design-system-templates.md) — Use when defining whole-screen templates — list, detail, form — each built from components and carrying its own contract.
- [`design-system-tokens`](skills/design-system-tokens.md) — Use when defining semantic design tokens — the only place raw values live. Each name says what the value is for, not how it looks.
- [`design-system-triage`](skills/design-system-triage.md) — Use when routing labelled new parts to triage — each labelled part reaches the design-system owner, who decides whether a component changes.
- [`ui-design-builder-template`](skills/ui-design-builder-template.md) — Use when designing canvas specs, UI motion, prototypes, journeys and UX rules (template entry). Designer hand: owns UI design work end to end. Designs in canvas first. Outputs template-agentic-design documents for the coder to implement; every output is audited by the design reviewer.
- [`ui-design-reviewer-template`](skills/ui-design-reviewer-template.md) — Use when running adversarial design reviews and critiques (template entry). Design-review hand: runs adversarial design reviews and critiques (rendered and usability lenses; the code lens is run by the code reviewer), scores screens, flows and prototypes with an adversarial stance, and outputs the designer audit reports. Sidecar oversight of the designer work — never downstream, never writes production code.
- [`prototype-builder-agent-soul`](skills/prototype-builder-agent-soul.md) — Use when building interactive prototype artifacts from canvas specs
- [`prototype-reviewer-agent-soul`](skills/prototype-reviewer-agent-soul.md) — Use when reviewing prototype artifacts — usability scoring
- [`ui-copy-rules`](skills/ui-copy-rules.md) — Use when writing or reviewing user-facing copy, translation/glossary content, and Italian copy: voice, tone and language conventions.
- [`ui-critique-review`](skills/ui-critique-review.md) — Use when running adversarial design reviews and critiques — scores screens, flows and prototypes with an adversarial stance.
- [`ui-design`](skills/ui-design.md) — Common knowledge for UI design and design-system work — references every skill in the plugin: canvas spec, motion, prototypes, journeys, UX rules, copy, critique review, and design system (tokens, components, templates, contracts, rules, harness, CMP checks, triage).
- [`ui-design-builder-agent-soul`](skills/ui-design-builder-agent-soul.md) — Use when designing UIs — visual design, canvas specs, motion, prototypes, journeys, UX, copy.
- [`ui-design-reviewer-agent-soul`](skills/ui-design-reviewer-agent-soul.md) — Use when reviewing UI designs — adversarial critique, scoring, design-system completeness.
- [`ui-motion-rules`](skills/ui-motion-rules.md) — Use when defining UI animation and motion — whether to animate, easing, duration, springs, press feedback, popovers, drawers, reduced motion.
- [`ui-prototype-design`](skills/ui-prototype-design.md) — Use when prototyping a page or feature from meeting notes or requirements as a decision aid.
- [`user-journey-flow-design`](skills/user-journey-flow-design.md) — Use when designing interaction flows — states, transitions, edge cases before implementation.
- [`ux-rules`](skills/ux-rules.md) — Use when defining user-facing forms, entity add/edit/remove flows, empty states, destructive actions, info callouts, validation and submit buttons.

## Agents (4)

- [`prototype-builder`](agents/prototype-builder.md) — Prototype-builder agent: builds interactive prototype artifacts from a canvas spec or requirements, scripted for heuristic review — the flows and states that make Nielsen's behavioural heuristics judgeable. Throwaway artifact code, never production code.
- [`prototype-reviewer`](agents/prototype-reviewer.md) — Prototype-review agent: exercises interactive prototype artifacts and owns the whole usability score when a prototype exists — the rendered lens judged through the real states, plus Nielsen's behavioural heuristics and observable interaction behaviour. Judges the exercised prototype, never canvas boards; never judges code.
- [`ui-design-builder`](agents/ui-design-builder.md) — UI designer builder — lean agent: canvas specs, UI motion, prototypes, journeys, UX rules, copy. Delegates to tool adapter (claude-code, open-code).
- [`ui-design-reviewer`](agents/ui-design-reviewer.md) — UI design reviewer — lean agent: adversarial critique, scoring, design-system completeness, CMP-01 to CMP-04, triage routing. Delegates to tool adapter (claude-code, open-code).


---

## Plugin: `ui-design`

**24 skill(s):**

- [`canvas-spec`](skills/canvas-spec.md)
- [`design-system-agents-md`](skills/design-system-agents-md.md)
- [`design-system-cmp-checks`](skills/design-system-cmp-checks.md)
- [`design-system-components`](skills/design-system-components.md)
- [`design-system-contracts`](skills/design-system-contracts.md)
- [`design-system-decision-map`](skills/design-system-decision-map.md)
- [`design-system-harness`](skills/design-system-harness.md)
- [`design-system-rules`](skills/design-system-rules.md)
- [`design-system-templates`](skills/design-system-templates.md)
- [`design-system-tokens`](skills/design-system-tokens.md)
- [`design-system-triage`](skills/design-system-triage.md)
- [`prototype-builder-agent-soul`](skills/prototype-builder-agent-soul.md)
- [`prototype-reviewer-agent-soul`](skills/prototype-reviewer-agent-soul.md)
- [`ui-copy-rules`](skills/ui-copy-rules.md)
- [`ui-critique-review`](skills/ui-critique-review.md)
- [`ui-design`](skills/ui-design.md)
- [`ui-design-builder-agent-soul`](skills/ui-design-builder-agent-soul.md)
- [`ui-design-builder-template`](skills/ui-design-builder-template.md)
- [`ui-design-reviewer-agent-soul`](skills/ui-design-reviewer-agent-soul.md)
- [`ui-design-reviewer-template`](skills/ui-design-reviewer-template.md)
- [`ui-motion-rules`](skills/ui-motion-rules.md)
- [`ui-prototype-design`](skills/ui-prototype-design.md)
- [`user-journey-flow-design`](skills/user-journey-flow-design.md)
- [`ux-rules`](skills/ux-rules.md)
