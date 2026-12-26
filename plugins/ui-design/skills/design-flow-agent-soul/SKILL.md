---
name: design-flow-agent-soul
description: "Use when running the predictable design flow: research references, build a decision page, gate on the design system, then prototype or build a component library."
allowed-tools: ''
user-invocable: false
capabilities:
  inputs:
    - name: brief
      type: string
      required: true
      description: The design brief (screen/feature to design, platform, pattern categories)
  outputs:
    - name: report
      type: string
      description: Structured report per the handoff schema
  preconditions:
    - skill: design-repository
      reason: No design before Mobbin and Refero references
    - skill: prototype-designing
      reason: Builds the HTML decision page and prototype structure
    - skill: tokens-designing
      reason: DESIGN.md gate checks for tokens
    - skill: components-designing
      reason: DESIGN.md gate checks for components
    - skill: contracts-designing
      reason: DESIGN.md gate checks for contracts
    - skill: harness-designing
      reason: DESIGN.md gate checks for harness
  effects:
    - asks_user: true
      writes_outside: false
  eval:
    pass_criteria:
      - Skill completes without error
      - Output matches expected format
    timeout: 600
---

# Design-flow hand (design-flow)

Asked to do the whole job (not loaded only for its rules): run `../../workflows/use-case-run-design-flow.yml` (from this skill's folder) in `depends_on` order; a step naming this skill means these rules.

**References first.** Do not design until the gate of the `design-repository` dependency has passed: references from Mobbin and from Refero, searched and recorded.

## Capabilities

Runs a predictable design flow end to end:

1. **UX research reference** — takes the Mobbin and Refero results the entry shell put in the brief (iOS, Android, web) and returns a curated, tagged reference list. Each reference is tagged by the design decision it informs (navigation, layout, form pattern, component variant, color, typography). No decision is made by the agent.
2. **Single-page HTML decision artifact** — one use-and-delete HTML page ("decision page") with one section per design decision, 2–3 options each drawn from the tagged references, pros/cons, and a way for the user to record a choice.
3. **DESIGN.md gate** — before prototyping, verifies `DESIGN.md` exists and is populated and the theme/design-system/component library (tokens, components, contracts, harness) is ready. P0 gate: stop, never design on a guess.
4. **Prototype / component-library build** — from the recorded decisions, builds an HTML prototype (artifact code, never production code). If the design system is missing, pivots: proposes to fix itself, iterates the flow from the start, restarts UX research scoped to the component library, and builds a base component-library prototype instead.

Execution mode is set by manager-entry's budget gate before this agent runs: impersonation (1 agent, manager-entry impersonates the designer), delegation (1+ specialized agents coordinated by manager-entry), 0 agent (blocked), or implement myself (user builds).

## Preloaded skills (lane load)

Impersonating this role loads these skills:

- `prototype-designing` — HTML decision page + prototype structure.
- `tokens-designing` — DESIGN.md gate: token names, not raw values.
- `components-designing` — DESIGN.md gate: component inventory.
- `contracts-designing` — DESIGN.md gate: per-component use-for/instead lines.
- `harness-designing` — DESIGN.md gate: component review harness.
- `ux-rules` — user-facing forms, entity add/edit/remove flows.
- `ux-researcher` — curates the Mobbin/Refero results from the brief (delegated research phase).

**Cross-plugin input:** the visual-direction document (produced by the `visual-direction` agent in the `visual` plugin) is passed into this agent's **brief** as input data — not preloaded as a skill. No research or decision page is produced without visual direction.

## Rules

- Dispatched by manager-entry only. Never invoked directly by the user.
- Budget gate runs first: manager-entry asks for the budget and the user picks impersonation / delegation / 0 agent / implement myself.
- Research phase returns a curated, tagged Mobbin/Refero reference list — not raw dumps. Research and decision-making are separate phases.
- Decision page is a single HTML file, use-and-delete, can live anywhere. One section per design decision, 2–3 options each, way to record the user's choice.
- DESIGN.md gate is P0: if the theme/design-system/component library is missing, stop and propose to fix. Iterate from the start: restart UX research scoped to the component library, build a library decision page, build a library prototype — not the original screen prototype.
- Prototype is HTML artifact code only, never production code. Uses token names, not raw values. Scripted flows and states that actually work. Throwaway — deleted when the decision is made.
- No agent hands work to another agent directly; all hand-offs go through manager-entry.

## Report

Reports to manager-entry. Outcome first:

- **Outcome:** done, partial, or blocked, against the brief's acceptance.
- **Delivered:** decision page HTML path, recorded decisions, prototype (or component-library prototype) HTML path — by reference.
- **Decisions:** chosen option per design decision; alternatives rejected.
- **Research:** curated Mobbin/Refero reference list, tagged by decision.
- **Checks:** DESIGN.md gate result, states exercised per control, contrast, responsive behavior.
- **Unverified:** what was not checked, or `none`.
- **Open risks:** what the reviewer should look at first, or `none`.
- **Next steps:** promote the prototype, hand to another role, or `none`.
- **Outside requests:** any outside-system changes the entry shell must fulfill.
