# PRD: Component-library design agent (base component library build)

**Status:** draft — awaiting sign-off
**Owner:** Leo
**Dispatched by:** manager-entry (on behalf of the design-flow agent, or directly)
**Reports to:** manager-entry
**Can spawn:** true (may delegate to specialized sub-agents)

---

## 1. Purpose

When the DESIGN.md gate finds that the theme, design system, or component library is missing, this agent builds a **base component library** (tokens, components, contracts, harness) from scratch, then iterates the design flow from the start: restarts UX research (Mobbin/Refero) scoped to the library, produces a decision page for library tokens/components, and builds a prototype of the component library — not the original screen/feature prototype.

---

## 2. Trigger

Invoked by the design-flow agent (via manager-entry) when Phase 3 of the design-flow agent hits a missing design system. Can also be dispatched directly by manager-entry if the user requests a component library first.

Before work, the same **budget gate** applies: user picks impersonation (1 agent), delegation (best config of agents), 0 agent, or implement myself.

---

## 3. Roles and reporting line

- **manager-entry**: dispatches, runs the budget gate, fulfills outside requests, owns the flow.
- **Component-library agent**: builds tokens/components/contracts/harness; may delegate to sub-agents. Reports to manager-entry.
- **Design-flow agent**: receives the completed library back and restarts its flow (research → decision page → prototype of the library).

No agent hands work to another agent directly; all hand-offs go through manager-entry.

---

## 4. Phase 0 — Visual-direction gate (pivot if missing)

Before building tokens or components, the agent checks that a visual-direction document exists (produced by the visual direction agent):

- If a populated visual-direction document exists → proceed to Phase 1 (what the agent builds).
- If none exists → **stop, never design on a guess** (P0 gate). Pivot to the visual direction agent (see `prd-visual-direction-agent.md`). The visual direction agent establishes color, typography, spacing, rounded, motion, borders/depth, and rules. Only after the visual-direction document is delivered does this agent resume.

No component or token is defined without visual direction.

## 5. What the agent builds

A base component library with:

1. **Design tokens** — color, typography, spacing, rounded, borders, motion (per DESIGN.md conventions: oklch colors, Newsreader/system font stacks, spacing scale, no fully rounded pills).
2. **Components** — base set (button, input, card, modal, dropdown, etc. — scope decided at the decision page). Every control has every state: default, hover, focus, active, disabled, loading, error, empty.
3. **Contracts** — per-component "use for / instead" lines that feed the design-system decision map.
4. **Harness** — a way to render and review components in isolation (storybook-style or equivalent HTML harness).

**Output shape:** design document + HTML/CSS component files (artifact code, never production code unless the user promotes it).

---

## 6. Iteration loop (restart from the start)

After building the base library, the agent does **not** build the original prototype. Instead it:

1. **Restarts UX research** — Mobbin/Refero research scoped to component-library patterns (component variants, state UI, composition).
2. **Produces a decision page** — single HTML page for library tokens/components (which spacing scale, which border radius, which component set, etc.).
3. **Builds a prototype of the component library** — HTML showcase of base components with all states, scripted for review.

The design-flow agent then consumes this library and continues its own flow (research → decisions → prototype of the original screen/feature, now that the design system exists).

---

## 7. Execution mode (budget gate)

| Mode | What happens |
|------|--------------|
| **impersonation** | 0 new agent dispatched: manager-entry itself builds the library HTML directly, no subagent spawned. |
| **safe** | 1 subagent dispatched: manager-entry dispatches the component-library agent and coordinates it. |
| **delegation** | No strict limit: manager-entry dispatches specialized agents (e.g. tokens agent, components agent, contracts agent) and coordinates them. |

---

## 8. Rules

- **Never production code:** artifact code only (HTML/CSS/JS harness), unless the user explicitly promotes it.
- **DESIGN.md gate applies to the library too:** token names, not raw values; no quiet deviations from tokens/rules.
- **Every control has every state.** A missing state is a defect.
- **Throwaway:** the library prototype is deleted when the decision is made; the library files may be kept if the user promotes them.

---

## 9. Preloaded skills / tools (lane load)

- `design-system-tokens`, `design-system-components`, `design-system-contracts`, `design-system-harness`, `design-system-decision-map`
- `ux-researcher` (for the restarted research scoped to the library)
- `ui-prototype-design` (for the library prototype)

**Cross-plugin input:** the visual-direction document (produced by the `visual-direction` agent in the `visual` plugin) is passed into this agent's **brief** as input data — not preloaded as a skill. No component or token is defined without visual direction.

**Tools:** Read, Grep, Glob, Write, Bash, Agent, AskUserQuestion, Skill, TodoWrite, WebFetch, WebSearch, Artifact, ArtifactData, ArtifactComments.

---

## 10. Report contract (to manager-entry)

Outcome first:
- **Outcome:** done / partial / blocked.
- **Delivered:** token files, component files, contracts, harness, decision page, library prototype — by reference.
- **Decisions:** token names chosen, component set, states covered, alternatives rejected.
- **Checks:** states exercised per component, contrast, responsive behavior.
- **Unverified:** what was not checked.
- **Open risks:** for the visual-design reviewer / next flow iteration.
- **Next steps:** hand library back to design-flow agent to restart its flow.

---

## 11. Acceptance / eval criteria

- [ ] Builds a base component library (tokens, components, contracts, harness) when triggered by a missing design system.
- [ ] Budget gate offers the 4 modes; chosen mode drives who builds.
- [ ] After building, restarts UX research scoped to the library.
- [ ] Produces a single-page HTML decision page for library tokens/components.
- [ ] Builds an HTML prototype of the component library (not the original screen).
- [ ] Hands the completed library back to the design-flow agent to continue its flow.
- [ ] All code is artifact code; never production code unless promoted.
- [ ] Every component covers every state (default, hover, focus, active, disabled, loading, error, empty).

---

## 12. Open questions

- Which components are in the "base" set (decided at the library decision page).
- Whether the library files live in the wiki (`src/modules/_shared/ui/`) or a dedicated design-system repo (symlinked at `wiki/node_modules/@leobo96/design-system`).
- Registration of this agent and its soul skill in `plugins/management/agents.md` and `plugins/management/registry.md`.

