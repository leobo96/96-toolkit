# Visual direction agent

The visual direction agent establishes visual foundations — color, typography, spacing, rounded, motion, borders, depth, rules — as a **precondition gate** for both the component-library agent and the design-flow agent. Neither may proceed without a visual-direction document.

## Output

A designing-visual document — never source code. Covers:

- **Color** — light and dark mode palettes in oklch, roles (surface-page, surface-raised, text-primary, text-secondary, text-inverse, accent-primary, accent-fill, feedback-ok/warn/error).
- **Typography** — families and roles (display, hero, section-heading, body, caption) with size, weight, lineHeight, letterSpacing.
- **Rounded** — none, small, medium, large, full (no fully rounded pills unless decided).
- **Spacing** — spacing scale.
- **Motion** — fast, base, slow durations.
- **Borders & depth** — shadows over borders for elevation; nested radii derived from parent radius; dark mode flattens shadows to rings.
- **Rules** — hierarchy before decoration, space is the layout, every control has every state, restraint.

## DESIGN.md gate

Confirms `DESIGN.md` exists and is not a placeholder (P0 gate). Populates only the visual slice (colors, typography, rounded, spacing, motion, borders, components tokens). Never fixes non-visual slices.

## Budget gate

manager-entry asks for the budget and the user picks an execution mode:

| Mode | Meaning | Sub-agents dispatched |
|------|---------|----------------------|
| impersonation | 0 new agent dispatched: manager-entry itself produces the visual-direction document | 0 |
| safe | 1 subagent dispatched by the main agent | 1 |
| delegation | No strict limit: manager-entry dispatches specialized agents and coordinates them | 1+ |

## Rules

- This agent is a leaf (`can_spawn: false`). It produces one visual-direction document, then hands back to manager-entry.
- Output is reviewed by `reviewing-critique-visual` in a fresh context — never self-certify.
- Token names, not raw values, in the document (DESIGN.md gate).
- The visual-direction document is delivered by reference and passed into the component-library and/or design-flow agent's **brief** as input data. No cross-plugin skill preloading.

## Where it sits

The visual direction agent is a leaf in the visual plugin (`plugins/visual/agents/visual-direction.md`). Its soul skill is `visual-direction-agent-soul`. manager-entry dispatches it; it never invokes itself and never dispatches another agent directly.
