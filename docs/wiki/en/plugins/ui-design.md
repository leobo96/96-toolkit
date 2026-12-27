# ui-design

## ui-design

# ui-design (1.0.0)

Repo UI design skills: reusable UI/UX and design-system capabilities for building and reviewing designs.

Source: `./plugins/ui-design`

## Skills (18)

- [`canvas-spec-writing`](skills/canvas-spec-writing.md) — Use when creating canvas component specs — slots, props, responsive behavior, variants and edge cases as a consumable document.
- [`component-library-agent-soul`](skills/component-library-agent-soul.md) — Use when building a base design-system component library (tokens, components, contracts, harness) after the DESIGN.md gate finds it missing, then restarting UX research scoped to the library and building a library prototype.
- [`current-ux-auditing`](skills/current-ux-auditing.md) — Use when the screens of an existing feature must be audited for where users struggle - a friction inventory before a redesign, or a "why is this hard to use?" question. Not for scoring a proposed design or a prototype.
- [`design-flow-agent-soul`](skills/design-flow-agent-soul.md) — Use when running the predictable design flow: research references, build a decision page, gate on the design system, then prototype or build a component library.
- [`design-system-authoring`](skills/design-system-authoring.md) — Use when building, checking or changing a design system: tokens, components, contracts, templates, screen rules, decision map, AGENTS.md, harness, component checks or new-part triage.
- [`journey-flow-designing`](skills/journey-flow-designing.md) — Use when designing interaction flows — states, transitions, edge cases before implementation.
- [`mockup-builder-agent-soul`](skills/mockup-builder-agent-soul.md) — Use when drawing a mockup, canvas boards of screens and flows with their states, motion notes and copy.
- [`mockup-reviewer-agent-soul`](skills/mockup-reviewer-agent-soul.md) — Use when reviewing a mockup (canvas boards or static screens) with adversarial critique and scoring.
- [`prototype-builder-agent-soul`](skills/prototype-builder-agent-soul.md) — Use when building interactive prototype artifacts from canvas specs
- [`prototype-designing`](skills/prototype-designing.md) — Use when prototyping a page or feature from meeting notes or requirements as a decision aid.
- [`prototype-planning`](skills/prototype-planning.md) — Use when a task changes what a person sees or how information is organised (UI, redesign, site or wiki structure) at tier L: a reviewed prototype artifact and the person's pick come before the implementation plan.
- [`prototype-reviewer-agent-soul`](skills/prototype-reviewer-agent-soul.md) — Use when reviewing prototype artifacts — usability scoring
- [`ui-copy-rules`](skills/ui-copy-rules.md) — Use when writing or reviewing user-facing copy, translation/glossary content, and Italian copy: voice, tone and language conventions.
- [`ui-critiquing`](skills/ui-critiquing.md) — Use when running adversarial design reviews and critiques — scores screens, flows and prototypes with an adversarial stance.
- [`ui-design-rules`](skills/ui-design-rules.md) — Use when starting UI design or design-system work and you need the map of every skill in the plugin: canvas spec, motion, prototypes, journeys, UX rules, copy, critique review, and design system (tokens, components, templates, contracts, rules, harness, CMP checks, triage).
- [`ui-motion-rules`](skills/ui-motion-rules.md) — Use when defining UI animation and motion — whether to animate, easing, duration, springs, press feedback, popovers, drawers, reduced motion.
- [`ux-researcher-agent-soul`](skills/ux-researcher-agent-soul.md) — Use when gathering design inspiration through design repositories (Refero, Mobbin) via the design-repository port — returns curated references feeding the design-flow decision page.
- [`ux-rules`](skills/ux-rules.md) — Use when defining user-facing forms, entity add/edit/remove flows, empty states, destructive actions, info callouts, validation and submit buttons.

## Agents (4)

- [`prototype-builder`](agents/prototype-builder.md) — Prototype-builder agent: builds interactive prototype artifacts from a canvas spec or requirements, scripted for heuristic review — the flows and states that make Nielsen's behavioural heuristics judgeable. Throwaway artifact code, never production code.
- [`prototype-reviewer`](agents/prototype-reviewer.md) — Prototype-review agent: exercises interactive prototype artifacts and owns the whole usability score when a prototype exists — the rendered lens judged through the real states, plus Nielsen's behavioural heuristics and observable interaction behaviour. Judges the exercised prototype, never canvas boards; never judges code.
- [`mockup-builder`](agents/mockup-builder.md) — UI designer builder — lean agent: canvas specs, UI motion, prototypes, journeys, UX rules, copy. Delegates to tool adapter (claude-code, open-code).
- [`mockup-reviewer`](agents/mockup-reviewer.md) — UI design reviewer — lean agent: adversarial critique, scoring, design-system completeness, CMP-01 to CMP-04, triage routing-doing. Delegates to tool adapter (claude-code, open-code).


---

## Plugin: `ui-design`

**18 skill(s):**

- [`canvas-spec-writing`](skills/canvas-spec-writing.md)
- [`component-library-agent-soul`](skills/component-library-agent-soul.md)
- [`current-ux-auditing`](skills/current-ux-auditing.md)
- [`design-flow-agent-soul`](skills/design-flow-agent-soul.md)
- [`design-system-authoring`](skills/design-system-authoring.md)
- [`journey-flow-designing`](skills/journey-flow-designing.md)
- [`mockup-builder-agent-soul`](skills/mockup-builder-agent-soul.md)
- [`mockup-reviewer-agent-soul`](skills/mockup-reviewer-agent-soul.md)
- [`prototype-builder-agent-soul`](skills/prototype-builder-agent-soul.md)
- [`prototype-designing`](skills/prototype-designing.md)
- [`prototype-planning`](skills/prototype-planning.md)
- [`prototype-reviewer-agent-soul`](skills/prototype-reviewer-agent-soul.md)
- [`ui-copy-rules`](skills/ui-copy-rules.md)
- [`ui-critiquing`](skills/ui-critiquing.md)
- [`ui-design-rules`](skills/ui-design-rules.md)
- [`ui-motion-rules`](skills/ui-motion-rules.md)
- [`ux-researcher-agent-soul`](skills/ux-researcher-agent-soul.md)
- [`ux-rules`](skills/ux-rules.md)
