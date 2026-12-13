# Visual design

Visual design decides how a surface looks before anything is built: surfaces, color, typography, layout and hierarchy. Its only output is `design.md`, a consumable visual-design document that an implementation skill can build from — never source code.

```mermaid
flowchart TD
    Brief[("Brief<br/>intent, surface, acceptance")]:::io
    Builder["leo-visual-designer-builder<br/>defines creative direction"]:::role
    DesignMd[("design.md<br/>surfaces, color, typography,<br/>layout, hierarchy, edge cases")]:::artifact
    Reviewer["leo-visual-designer-reviewer<br/>adversarial audit, score 0-100"]:::role
    Coder["Implementation skill<br/>builds from design.md"]:::role

    Brief -->|brief| Builder
    Builder -->|design.md| DesignMd
    DesignMd -->|audit| Reviewer
    Reviewer -->|score + findings| Builder
    Reviewer -->|handoff| Coder

    classDef io fill:#fff3e0,stroke:#ef6c00,stroke-width:2px
    classDef role fill:#e8f5e9,stroke:#2e7d32,stroke-width:2px
    classDef artifact fill:#e3f2fd,stroke:#1565c0,stroke-width:2px
```

The builder owns visual design end to end. It defines the creative direction for a surface and produces `design.md` with six sections, in order: surfaces, color, typography, layout, hierarchy and edge cases. Every output is audited by the visual-design reviewer. The builder never writes React components, Tailwind classes or production code, and never partial-implements: it hands off complete visual-design documents.

The reviewer audits the builder's output adversarially: it assumes the design is wrong until the evidence proves it right. It scores `design.md` against the visual-design skill's scoring system — one visual number from 0 to 100, built from six dimensions (surfaces, color, typography, layout, hierarchy, edge cases). It never grades its own work or this session's work, and never reviews CSS, Tailwind, components or implementation code — code review is the code reviewer's run.

Reviews produce one visual number, 0–100. Each dimension scores 0–4 (4 excellent, 0 absent), weighted: surfaces 20%, color 25%, typography 20%, layout 20%, hierarchy 10%, edge cases 5%. A P0 or P1 finding caps its dimension at 2; a P2 caps at 3; P3 never caps.

- Any P0: score capped at 59, verdict **Blocked**.
- Approve with changes: no P0, but any P1, or score under 85.
- Ship it: no P0 or P1 and score at least 85.

Bands: 90–100 excellent, 75–89 good, 60–74 needs work, 0–59 poor or blocked.

If the user wants the design turned into components, the document is handed to the coder (`leo-agentic-manager-product-eng-react-component-rules` or equivalent). Design and implementation are never done in the same turn unless the user asks.

## Where the code lives

*Verify against the live tree; this may be stale.*

- `plugins/leo-agentic-visual-designer/skills/leo-agentic-visual-designer/SKILL.md`
- `plugins/leo-agentic-visual-designer/agents/leo-visual-designer-builder.md`
- `plugins/leo-agentic-visual-designer/agents/leo-visual-designer-reviewer.md`
