# souls

## souls

# souls (0.1.0)

Agent souls and personas — thin composition layers that load skill catalogues from domain plugins.

Source: `./plugins/souls`

## Skills (20)

- [`copywriter-builder-agent-soul`](skills/copywriter-builder-agent-soul.md) — Use when drafting personal-site copy or work notes from a brief
- [`copywriter-reviewer-agent-soul`](skills/copywriter-reviewer-agent-soul.md) — Use when reviewing copy — diagnosis, seven sweeps, reader test, score
- [`eng-agent-soul`](skills/eng-agent-soul.md) — Use when implementing backend and frontend code — DDD/CQRS, React, TypeScript
- [`eng-reviewer-agent-soul`](skills/eng-reviewer-agent-soul.md) — Use when auditing code diffs against conventions and frontend load speed
- [`librarian-builder-agent-soul`](skills/librarian-builder-agent-soul.md) — Use when drafting docs, wiki pages and skill docs from raw sources
- [`librarian-reviewer-agent-soul`](skills/librarian-reviewer-agent-soul.md) — Use when auditing docs and wiki pages against docs governance
- [`manager-entry-agent-soul`](skills/manager-entry-agent-soul.md) — Use when running the entry shell and tech lead role — sizes and routes the person's request, owns the composition root (alias table, modules map), dispatches to port contracts and use cases, coordinates code review and QA sign-off.
- [`manager-entry-template-design`](skills/manager-entry-template-design.md) — Use when designing canvas specs, UI motion, prototypes, journeys and UX rules (template entry). Designer hand: owns UI design work end to end. Designs in canvas first. Outputs template-agentic-design documents for the coder to implement; every output is audited by the design reviewer.
- [`manager-entry-template-design-reviewer`](skills/manager-entry-template-design-reviewer.md) — Use when running adversarial design reviews and critiques (template entry). Design-review hand: runs adversarial design reviews and critiques (rendered and usability lenses; the code lens is run by the code reviewer), scores screens, flows and prototypes with an adversarial stance, and outputs the designer audit reports. Sidecar oversight of the designer work — never downstream, never writes production code.
- [`platform-agent-soul`](skills/platform-agent-soul.md) — Use when releasing to prod — ship, promote, CI/CD, git flow
- [`pm-reviewer-agent-soul`](skills/pm-reviewer-agent-soul.md) — Use when auditing PM output — PRD pages, tracker completeness, acceptance criteria
- [`prototype-builder-agent-soul`](skills/prototype-builder-agent-soul.md) — Use when building interactive prototype artifacts from canvas specs
- [`prototype-reviewer-agent-soul`](skills/prototype-reviewer-agent-soul.md) — Use when reviewing prototype artifacts — usability scoring
- [`qa-agent-soul`](skills/qa-agent-soul.md) — Use when verifying before completion — QA sign-off, test audits, journey walks, pre-launch sweeps, CI fixes
- [`security-agent-soul`](skills/security-agent-soul.md) — Use when a security-relevant change needs a pre-launch sweep or sign-off
- [`ui-design-builder-soul`](skills/ui-design-builder-soul.md) — Use when designing UIs — visual design, canvas specs, motion, prototypes, journeys, UX, copy.
- [`ui-design-reviewer-soul`](skills/ui-design-reviewer-soul.md) — Use when reviewing UI designs — adversarial critique, scoring, design-system completeness.
- [`ux-researcher-agent-soul`](skills/ux-researcher-agent-soul.md) — Use when product scope or user-research insight is needed — decides scope, priorities and trade-offs, gathers user evidence, and hands implementation and design work to the lead that dispatched it.
- [`visual-designer-visual-design-builder-agent-soul`](skills/visual-designer-visual-design-builder-agent-soul.md) — Use when building visual designs from briefs — surfaces, color, typography
- [`visual-designer-visual-design-reviewer-agent-soul`](skills/visual-designer-visual-design-reviewer-agent-soul.md) — Use when reviewing visual designs — adversarial critique and scoring

## Agents (18)

- [`copywriter-builder`](agents/copywriter-builder.md)
- [`copywriter-reviewer`](agents/copywriter-reviewer.md)
- [`eng`](agents/eng.md)
- [`eng-reviewer`](agents/eng-reviewer.md)
- [`librarian-builder`](agents/librarian-builder.md)
- [`librarian-reviewer`](agents/librarian-reviewer.md)
- [`manager-entry`](agents/manager-entry.md)
- [`platform`](agents/platform.md)
- [`pm-reviewer`](agents/pm-reviewer.md)
- [`prototype-builder`](agents/prototype-builder.md)
- [`prototype-reviewer`](agents/prototype-reviewer.md)
- [`qa`](agents/qa.md)
- [`security`](agents/security.md)
- [`ui-design-builder`](agents/ui-design-builder.md)
- [`ui-design-reviewer`](agents/ui-design-reviewer.md)
- [`ux-researcher`](agents/ux-researcher.md)
- [`visual-designer-visual-design-builder`](agents/visual-designer-visual-design-builder.md)
- [`visual-designer-visual-design-reviewer`](agents/visual-designer-visual-design-reviewer.md)


---

## Plugin: `souls`

**20 skill(s):**

- [`copywriter-builder-agent-soul`](skills/copywriter-builder-agent-soul.md)
- [`copywriter-reviewer-agent-soul`](skills/copywriter-reviewer-agent-soul.md)
- [`eng-agent-soul`](skills/eng-agent-soul.md)
- [`eng-reviewer-agent-soul`](skills/eng-reviewer-agent-soul.md)
- [`librarian-builder-agent-soul`](skills/librarian-builder-agent-soul.md)
- [`librarian-reviewer-agent-soul`](skills/librarian-reviewer-agent-soul.md)
- [`manager-entry-agent-soul`](skills/manager-entry-agent-soul.md)
- [`manager-entry-template-design`](skills/manager-entry-template-design.md)
- [`manager-entry-template-design-reviewer`](skills/manager-entry-template-design-reviewer.md)
- [`platform-agent-soul`](skills/platform-agent-soul.md)
- [`pm-reviewer-agent-soul`](skills/pm-reviewer-agent-soul.md)
- [`prototype-builder-agent-soul`](skills/prototype-builder-agent-soul.md)
- [`prototype-reviewer-agent-soul`](skills/prototype-reviewer-agent-soul.md)
- [`qa-agent-soul`](skills/qa-agent-soul.md)
- [`security-agent-soul`](skills/security-agent-soul.md)
- [`ui-design-builder-soul`](skills/ui-design-builder-soul.md)
- [`ui-design-reviewer-soul`](skills/ui-design-reviewer-soul.md)
- [`ux-researcher-agent-soul`](skills/ux-researcher-agent-soul.md)
- [`visual-designer-visual-design-builder-agent-soul`](skills/visual-designer-visual-design-builder-agent-soul.md)
- [`visual-designer-visual-design-reviewer-agent-soul`](skills/visual-designer-visual-design-reviewer-agent-soul.md)
