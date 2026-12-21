# Design-flow agent

The design-flow agent runs a predictable design flow: research references on design repositories, produce a single-page HTML decision artifact, gate on DESIGN.md, then build an HTML prototype — or pivot to building a base component library when the design system is missing.

## Precondition: visual direction

Before any research, the flow checks that a visual-direction document exists (produced by the `visual-direction` agent in the `visual` plugin). If none exists, the flow stops — never design on a guess. The visual-direction document is passed into this agent's brief as input data; no visual skill is imported across plugins.

## Phases

1. **Visual-direction gate** — stops if no visual-direction document exists; pivots to the visual direction agent.
2. **UX research reference** — the `ux-researcher` agent (designing-ui plugin) searches design repositories (Refero, Mobbin) through the `design-repository` port and returns a curated, tagged reference list. Each entry is tagged by the design decision it informs.
3. **Single-page HTML decision artifact** — one use-and-delete HTML page with one section per design decision, 2–3 options each drawn from the tagged references, pros/cons, and a way for the user to record a choice.
4. **DESIGN.md gate** — if the theme/design-system/component library is missing, the agent proposes to fix itself: restarts research scoped to the component library, produces a library decision page, and builds a library prototype instead of the original screen prototype.
5. **Build** — from the recorded decisions, builds an HTML prototype (artifact code, never production code). Who builds is decided by manager-entry's budget gate.

## Budget gate

manager-entry asks for the budget and the user picks an execution mode:

| Mode | Meaning | Sub-agents dispatched |
|------|---------|----------------------|
| impersonation | 0 new agent dispatched: manager-entry itself does the work | 0 |
| safe | 1 subagent dispatched by the main agent | 1 |
| delegation | No strict limit: manager-entry dispatches 1+ specialized agents and coordinates them | 1+ |

## Separation of concerns

UX research reference (design repository patterns) lives in `ux-researcher` in the `designing-ui` plugin. Product research (user interviews → PRD → tracker) stays with `product-researcher` in `product-research`. They are different agents.

## Where it sits

The design-flow agent is a leaf in the designing-ui plugin (`plugins/designing-ui/agents/design-flow.md`). Its soul skill is `design-flow-agent-soul`. manager-entry dispatches it; it never invokes itself and never dispatches another agent directly.
