# PRD: Design-flow agent (UX research reference → decision page → prototype / component library)

**Status:** draft — awaiting sign-off
**Owner:** Leo
**Dispatched by:** manager-entry (never invoked directly by the user)
**Reports to:** manager-entry
**Can spawn:** true (delegation mode only)

---

## 1. Purpose

A predictable design flow that takes a design brief, researches UI references on Mobbin and Refero, produces a single-page HTML decision artifact where the user picks among design options, then builds an HTML prototype from the recorded decisions — or pivots to building a base component library when the theme/design-system/component library is missing.

Product research (user interviews → PRD) is a separate agent (`product-researcher` in `product-research`) and out of scope here. This agent owns UX research reference gathering only via `ux-researcher` in `ui-design`.

---

## 2. Trigger

manager-entry receives a design request and dispatches this agent. The user never calls it directly.

Before any work, manager-entry runs the **budget gate**: it asks the user for the budget and the user picks an execution mode:

| Mode | Meaning |
|------|---------|
| **impersonation** | 0 new agent dispatched: manager-entry itself does the work, no subagent spawned. |
| **safe** | 1 subagent dispatched by the main agent (manager-entry). |
| **delegation** | No strict limit: manager-entry dispatches 1+ specialized agents and coordinates them. |

The chosen mode determines who builds the HTML prototype / component library in Phase 5.

---

## 3. Roles and reporting line

- **manager-entry**: dispatches, runs the budget gate, fulfills outside requests, owns the flow, never does the step's work itself (except in impersonation mode, where manager-entry does the work with 0 subagents dispatched).
- **Design-flow agent**: runs in safe mode (1 subagent) or delegation mode (1+ subagents). Reports to manager-entry.
- **Component-library agent** (safe or delegation mode): specialized agent spun up when the design system is missing. See PRD `prd-component-library-agent.md`.
- No agent hands work to another agent directly; all hand-offs go through manager-entry.

---

## 4. Phase 0 — Visual-direction gate (pivot if missing)

Before researching references, the agent checks that a visual-direction document exists (produced by the visual direction agent):

- If a populated visual-direction document exists → proceed to Phase 1 (UX research reference).
- If none exists → **stop, never design on a guess** (P0 gate). Pivot to the visual direction agent (see `prd-visual-direction-agent.md`). The visual direction agent establishes color, typography, spacing, rounded, motion, borders/depth, and rules. Only after the visual-direction document is delivered does this agent resume.

No research or decision page is produced without visual direction.

---

## 5. Phase 1 — UX research reference (Mobbin / Refero)

**Input:** a design brief (screen/feature to design, platform, pattern categories).

**What happens:** manager-entry dispatches the `ux-researcher` agent (in `plugins/ui-design/`) with the brief. That agent researches design repositories (Refero, Mobbin) through the `design-repository` port and returns a curated, tagged reference list:

- Each entry = source (Mobbin/Refero), platform, pattern category, short summary, link/screenshot reference.
- **Tags each entry by the design decision it informs** (e.g. navigation, layout, form pattern, component variant, color, typography).

**Output:** structured report with the curated, tagged reference list. No decision is made by the research agent; tagging only links references to decisions.

**Why curated + tagged (not raw):** keeps research and decision-making as separate phases. The research agent gathers; the design-flow agent (and user) decides. Tags make the list feed the decision page without presumptively picking winners.

**Separation of concerns:** UX research reference (design repository patterns) lives in `ux-researcher` in the `ui-design` plugin. Product research (user interviews → PRD → tracker) stays with `product-researcher` in `product-research`. They are different agents.

---

## 6. Phase 2 — Single-page HTML decision artifact

**What it is:** one HTML page ("decision page", the "decisions tab"), use-and-delete, can live anywhere (comms/, docs/raw_sources/, or scratch). Not committed as a permanent artifact unless the user says so.

**Contents:** one section per design decision (layout, color, typography, component variant, …). Each section shows 2–3 options drawn from the tagged research references, with pros/cons and a way to record the user's choice.

**How a choice is recorded:** the user selects an option on the page; the selection is written back into the artifact (or reported back to manager-entry as the recorded decision). The page is then consumed by Phase 8 and discarded.

**Output:** the HTML file path + the recorded decisions (chosen option per decision).

---

## 7. Phase 3 — DESIGN.md gate (stop-if-missing, then fix)

Before prototyping, the agent runs the DESIGN.md gate:

- If `DESIGN.md` exists and is populated, and the theme/design-system/component library (tokens, components, contracts, harness) is ready → proceed to Phase 8.
- If anything is missing → **stop, never design on a guess** (P0 gate). The agent proposes to add/fix the missing pieces itself, iterating the process **from the start**:
  1. Restart UX research (Mobbin/Refero) scoped to the component library.
  2. Produce a decision page for component-library tokens/components.
  3. Build a prototype of the component library (base components only), not the original prototype.
- The agent may delegate the component-library build to a specialized component-library agent (see PRD `prd-component-library-agent.md`).

---

## 8. Phase 4 — Prototype / component library build (execution mode decides who)

From the recorded decisions, build an HTML prototype of the screen/feature:

- **Impersonation mode (1 agent):** manager-entry impersonates the designer and builds the HTML prototype directly.
- **Delegation mode (best):** manager-entry dispatches specialized agents (e.g. component-library agent + prototype-builder agent) and coordinates them.
- **0 agent / implement myself:** no build; the recorded decisions and decision page are handed back to the user.

**Prototype rules (per repo convention):**
- HTML artifact code only, never production code.
- Use token names, not raw values (DESIGN.md gate).
- Scripted for heuristic review: flows, states, variants that actually work.
- Throwaway: deleted when the decision is made.

**Output:** the HTML prototype by reference, plus its flow list and which states/transitions work.

---

## 9. Preloaded skills / tools (lane load)

To be finalized against the registry. Likely:

- `ux-researcher` — Mobbin/Refero research via design-repository port, curated list (delegated research phase).
- `ui-prototype-design` — HTML decision page + prototype structure.
- `design-system-tokens`, `design-system-components`, `design-system-contracts`, `design-system-harness` — DESIGN.md gate checks.
- `visual-design-builder-agent-soul` / `prototype-builder-agent-soul` — build phase (delegation mode).

**Cross-plugin input:** the visual-direction document (produced by the `visual-direction` agent in the `visual` plugin) is passed into this agent's **brief** as input data — not preloaded as a skill. No research or decision page is produced without visual direction.

**Tools:** Read, Grep, Glob, Write, Bash, Agent, AskUserQuestion, Skill, TodoWrite, WebFetch, WebSearch, Artifact, ArtifactData, ArtifactComments. (No `mcp__*` unless the user grants.)

---

## 10. Workflow (brief-in, report-out)

1. manager-entry → budget gate → user picks mode.
2. Design-flow agent → Phase 0 visual-direction gate → proceed OR pivot to visual direction agent.
3. Design-flow agent → Phase 5 research → report (curated, tagged reference list).
4. Design-flow agent → Phase 6 → single HTML decision page + recorded decisions.
5. Design-flow agent → Phase 7 DESIGN.md gate → proceed OR pivot to component library (restart from Phase 5 scoped to library).
6. Phase 8 build → HTML prototype (or component-library prototype) per chosen mode.
7. Report to manager-entry: outcome (done/partial/blocked), delivered artifacts, decisions made, checks run, open risks, next steps.

---

## 11. Acceptance / eval criteria

- [ ] manager-entry can dispatch the agent and receive a structured report.
- [ ] manager-entry can dispatch `ux-researcher` and receive a curated, tagged design-repository reference list.
- [ ] Budget gate offers the 4 modes and the chosen mode drives who builds.
- [ ] Research returns a curated, tagged Mobbin/Refero reference list (not raw dumps).
- [ ] Decision page is a single HTML file, use-and-delete, with 2–3 options per decision and a way to record a choice.
- [ ] DESIGN.md gate stops on missing design system and proposes to fix itself, iterating from the start.
- [ ] In impersonation mode, manager-entry builds the HTML prototype while impersonating the designer.
- [ ] In delegation mode, manager-entry dispatches and coordinates 1+ agents.
- [ ] Prototype is HTML only, uses token names, scripted flows/states, throwaway.
- [ ] Component-library pivot restarts UX research and builds a base component-library prototype.
- [ ] `ux-researcher` (ui-design) and `product-researcher` (product-research) are separate agents: design-inspiration gathering vs PRD/tracker work.

---

## 12. Open questions

- Exact file path/naming for the decision page and prototype (user decides per run).
- Whether the decision page's "select" writes back to the file or is reported verbally (proposed: reported back to manager-entry).
- Skill names for `ux-researcher` and the component-library agent (to be registered in `plugins/management/registry.md`).

