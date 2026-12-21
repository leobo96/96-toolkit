# Visual design

## Visual design

# Visual design

Visual design decides how a surface looks before anything is built: surfaces, color, typography, layout and hierarchy. It is the designer's contribution to the product hand, and its only output is a consumable document — `design.md` — never source code.

## The builder

The designing-visual builder (`visual-designer-builder`) owns visual design end to end. From a brief it defines the creative direction for a surface and produces `design.md` — the designing-visual document with surfaces, color, typography, layout and hierarchy. Every output is audited by the designing-visual reviewer. The builder never writes React components, Tailwind classes or production code, and never partial-implements: it hands off complete designing-visual documents.

## The reviewer

The designing-visual reviewer (`visual-designer-reviewer`) audits the builder's output adversarially: it assumes the design is wrong until the evidence proves it right. It scores `design.md` against the designing-visual skill's scoring system — one visual number from 0 to 100, built from six dimensions (surfaces, color, typography, layout, hierarchy, edge cases). It never grades its own work or this session's work, and never reviews CSS, Tailwind, components or implementation code — code review is the code reviewer's run.

## Scoring system

Reviews produce one visual number, 0–100. Each dimension scores 0–4 (4 excellent, 0 absent), weighted: surfaces 20%, color 25%, typography 20%, layout 20%, hierarchy 10%, edge cases 5%. A P0 or P1 finding caps its dimension at 2; a P2 caps at 3; P3 never caps.

- Any P0: score capped at 59, verdict **Blocked**.
- Approve with changes: no P0, but any P1, or score under 85.
- Ship it: no P0 or P1 and score at least 85.

Bands: 90–100 excellent, 75–89 good, 60–74 needs work, 0–59 poor or blocked.

## Output contract

The skill writes `design.md` with six sections, in order: surfaces, color, typography, layout, hierarchy, edge cases. If the user wants the design turned into components, the document is handed to the coder (`react-component-rules` or equivalent). Design and implementation are never done in the same turn unless the user asks.

## Where the code lives

*Verify against the live tree; this may be stale.*

- `plugins/agentic-visual-designer/skills/designing-visual/SKILL.md`
- `plugins/agentic-visual-designer/agents/visual-design-builder.md`
- `plugins/agentic-visual-designer/agents/visual-design-reviewer.md`


---

## Plugin: `visual`

**10 skill(s):**

- [`color-rules`](skills/color-rules.md)
- [`model-designing`](skills/model-designing.md)
- [`foundations-rules`](skills/foundations-rules.md)
- [`slide-design-rules`](skills/slide-design-rules.md)
- [`typography-rules`](skills/typography-rules.md)
- [`reviewing-critique-visual`](skills/reviewing-critique-visual.md)
- [`designing-visual`](skills/designing-visual.md)
- [`visual-design-builder-agent-soul`](skills/visual-design-builder-agent-soul.md)
- [`visual-design-reviewer-agent-soul`](skills/visual-design-reviewer-agent-soul.md)
- [`web-design-rules`](skills/web-design-rules.md)
