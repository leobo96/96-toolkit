# PRD: Visual direction agent (visual foundations gate for component-library and design-flow)

**Status:** draft — awaiting sign-off
**Owner:** Leo
**Dispatched by:** manager-entry (never invoked directly by the user)
**Reports to:** manager-entry
**Can spawn:** false (leaf agent; produces a visual-direction document, then hands back)

---

## 1. Purpose

Establish visual direction (color, typography, spacing, surfaces, motion, dark mode) as a **precondition gate** for both the component-library agent and the design-flow agent. Neither may proceed without a visual direction document. Outputs a designing-visual document — never production code.

This is distinct from UX research (Mobbin/Refero references) and from component-library builds. Visual direction decides *how it looks*; component library decides *what blocks exist*; design flow decides *which options the user picks*.

---

## 2. Trigger

Dispatched by manager-entry when:

- The design-flow agent's DESIGN.md gate finds no populated `DESIGN.md` / visual direction, **or**
- The component-library agent's DESIGN.md gate finds no tokens / visual foundations, **or**
- The user explicitly requests visual direction before any component or UI work.

Before work, the same **budget gate** applies: user picks impersonation (1 agent), delegation (best config — but this agent is a leaf, so delegation means manager-entry impersonates it), 0 agent, or implement myself.

---

## 3. Roles and reporting line

- **manager-entry**: dispatches, runs the budget gate, fulfills outside requests, owns the flow.
- **Visual direction agent**: leaf agent. Produces a visual-direction document; reports to manager-entry. Cannot spawn subagents.
- **Component-library agent** and **design-flow agent**: both block on the visual-direction document. They may not start until it exists and is populated.

No agent hands work to another agent directly; all hand-offs go through manager-entry.

---

## 4. What the agent produces

A **visual-direction document** (per the `designing-visual` skill contract) covering:

1. **Color** — light and dark mode palettes in oklch, roles (surface-page, surface-raised, text-primary, text-secondary, text-inverse, accent-primary, accent-fill, feedback-ok/warn/error).
2. **Typography** — families (ui, display, mono), roles (display, hero, section-heading, body, caption) with size, weight, lineHeight, letterSpacing.
3. **Rounded** — none, small, medium, large, full (per DESIGN.md conventions: no fully rounded pills unless decided).
4. **Spacing** — spacing scale (e.g. 72px, 64px, …).
5. **Motion** — fast, base, slow durations.
6. **Borders & depth** — shadows over borders for elevation; nested radii derived from parent radius; dark mode flattens shadows to rings.
7. **Rules (Do's and Don'ts)** — hierarchy before decoration, space is the layout, every control has every state, restraint.

**Output shape:** a designing-visual document (per `plugins/visual/skills/designing-visual/SKILL.md`), by reference. Never source code, never React, never Tailwind classes.

---

## 5. Gate behavior (blocking precondition)

| Consumer | Blocks when |
|----------|-------------|
| **Component-library agent** | No visual-direction document → cannot define tokens/components. |
| **Design-flow agent** | No visual-direction document → cannot build decision page or prototype on guesses. |

Both consumers must receive the visual-direction document (by reference) before they start. The visual direction agent does not build components or prototypes; it only establishes the visual foundations that those agents consume.

---

## 6. DESIGN.md gate (P0)

Per `model-designing`: if `DESIGN.md` is missing or a placeholder (P0), stop and route to the visual direction agent to build it in the model. Never design on a guess. The visual direction agent:

- Confirms `DESIGN.md` exists and is not a placeholder.
- Populates the visual slice (colors, typography, rounded, spacing, motion, borders, components tokens).
- Does not fix non-visual slices (that belongs to the owning skill).

---

## 7. Execution mode (budget gate)

| Mode | What happens |
|------|--------------|
| **impersonation** | 0 new agent dispatched: manager-entry itself produces the visual-direction document directly. |
| **safe** | 1 subagent dispatched: manager-entry dispatches the visual-direction agent and coordinates it. |
| **delegation** | No strict limit: manager-entry dispatches specialized agents and coordinates them. |

---

## 8. Preloaded skills / tools (lane load)

- `designing-visual` — produces the designing-visual document (surfaces, color, typography, layout, hierarchy).
- `foundations-rules` — hierarchy, spacing, icons, shadows, borders, nested radii, dark-mode depth.
- `color-rules` — color token selection and auditing.
- `typography-rules` — type token selection and auditing.
- `model-designing` — DESIGN.md existence and compliance gate.
- `reviewing-critique-visual` — fresh-context review of the visual-direction document (never self-score).

**Tools:** Read, Grep, Glob, Write, Bash, Agent, AskUserQuestion, Skill, TodoWrite, WebFetch, WebSearch, Artifact, ArtifactData, ArtifactComments. (No `mcp__*` unless the user grants.)

---

## 9. Report contract (to manager-entry)

Outcome first:

- **Outcome:** done / partial / blocked.
- **Delivered:** visual-direction document (per `designing-visual`), by reference.
- **Decisions:** color roles, typography roles, spacing scale, rounded values, motion durations, border/depth rules; alternatives rejected.
- **Checks:** DESIGN.md gate result (P0/P1/P2/P3), contrast, dark-mode depth, every-control-every-state.
- **Unverified:** what was not checked, or `none`.
- **Open risks:** for the designing-visual reviewer (fresh-context review required — never self-certify).
- **Next steps:** hand visual-direction document to component-library agent and/or design-flow agent to unblock them; or `none`.
- **Outside requests:** any outside-system changes the entry shell must fulfill.

---

## 10. Acceptance / eval criteria

- [ ] manager-entry can dispatch the visual direction agent and receive a structured report.
- [ ] Budget gate offers the 4 modes; chosen mode drives who produces the document.
- [ ] Visual-direction document covers color, typography, spacing, rounded, motion, borders/depth, rules.
- [ ] Document is a designing-visual document per `designing-visual` skill contract — never production code.
- [ ] DESIGN.md gate: missing/placeholder DESIGN.md (P0) stops flow and routes to this agent.
- [ ] Component-library agent and design-flow agent cannot start without the visual-direction document (enforced as a reported precondition, not silently bypassed).
- [ ] Output is reviewed by `reviewing-critique-visual` in a fresh context — never self-scored.
- [ ] Token names, not raw values, in the document (DESIGN.md gate).

---

## 11. Open questions

- Where does the visual-direction document live (comms/, docs/raw_sources/, or alongside DESIGN.md)?
- Registration of this agent in `plugins/management/agents.md` and `plugins/management/registry.md` (to be added after PRD sign-off).
- Whether the visual direction agent also writes DESIGN.md frontmatter or only the designing-visual document (proposed: document only; DESIGN.md writing is a separate step owned by the consumer or the user).

