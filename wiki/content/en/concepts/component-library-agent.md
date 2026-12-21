# Component-library agent

The component-library agent builds a base design-system component library (tokens, components, contracts, harness) when the DESIGN.md gate finds it missing, then restarts UX research scoped to the library and builds a library prototype — not the original screen/feature prototype.

## Precondition: visual direction

Before building tokens or components, the agent checks that a visual-direction document exists (produced by the `visual-direction` agent in the `visual` plugin). If none exists, it stops — never design on a guess — and pivots to the visual direction agent. The visual-direction document is passed into this agent's brief as input data.

## What it builds

1. **Design tokens** — color (oklch), typography, spacing scale, rounded, borders, motion (token names, never raw values).
2. **Components** — base set (button, input, card, modal, dropdown, … — scope decided at the library decision page). Every control has every state: default, hover, focus, active, disabled, loading, error, empty.
3. **Contracts** — per-component "use for / instead" lines that feed the design-system decision map.
4. **Harness** — a way to render and review components in isolation.

## Iteration loop

After building the base library, the agent does **not** build the original prototype. Instead it:

1. Restarts UX research scoped to component-library patterns (component variants, state UI, composition).
2. Produces a decision page for library tokens/components.
3. Builds a library prototype — HTML showcase of base components with all states, scripted for review.

The design-flow agent then consumes this library and continues its own flow now that the design system exists.

## Budget gate

manager-entry asks for the budget and the user picks an execution mode:

| Mode | Meaning | Sub-agents dispatched |
|------|---------|----------------------|
| impersonation | 0 new agent dispatched: manager-entry itself builds the library HTML | 0 |
| safe | 1 subagent dispatched by the main agent | 1 |
| delegation | No strict limit: manager-entry dispatches specialized agents and coordinates them | 1+ |

## Where it sits

The component-library agent is a leaf in the designing-ui plugin (`plugins/designing-ui/agents/component-library.md`). Its soul skill is `component-library-agent-soul`. manager-entry dispatches it; it never invokes itself and never dispatches another agent directly.
