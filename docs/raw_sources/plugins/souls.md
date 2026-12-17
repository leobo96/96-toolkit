# souls (0.1.0)

Agent souls and personas — thin composition layers that load skill catalogues from domain plugins.

Source: `./plugins/souls`

## Skills (20)

- [`copywriter-builder-agent-soul`](skills/copywriter-builder-agent-soul/) — Use when drafting personal-site copy or work notes from a brief
- [`copywriter-reviewer-agent-soul`](skills/copywriter-reviewer-agent-soul/) — Use when reviewing copy — diagnosis, seven sweeps, reader test, score
- [`eng-agent-soul`](skills/eng-agent-soul/) — Use when implementing backend and frontend code — DDD/CQRS, React, TypeScript
- [`eng-reviewer-agent-soul`](skills/eng-reviewer-agent-soul/) — Use when auditing code diffs against conventions and frontend load speed
- [`librarian-builder-agent-soul`](skills/librarian-builder-agent-soul/) — Use when drafting docs, wiki pages and skill docs from raw sources
- [`librarian-reviewer-agent-soul`](skills/librarian-reviewer-agent-soul/) — Use when auditing docs and wiki pages against docs governance
- [`manager-entry-agent-soul`](skills/manager-entry-agent-soul/) — Use when running the entry shell and tech lead role — sizes and routes the person's request, owns the composition root (alias table, modules map), dispatches to port contracts and use cases, coordinates code review and QA sign-off.
- [`manager-entry-template-design`](skills/manager-entry-template-design/) — Use when designing canvas specs, UI motion, prototypes, journeys and UX rules (template entry). Designer hand: owns UI design work end to end. Designs in canvas first. Outputs template-agentic-design documents for the coder to implement; every output is audited by the design reviewer.
- [`manager-entry-template-design-reviewer`](skills/manager-entry-template-design-reviewer/) — Use when running adversarial design reviews and critiques (template entry). Design-review hand: runs adversarial design reviews and critiques (rendered and usability lenses; the code lens is run by the code reviewer), scores screens, flows and prototypes with an adversarial stance, and outputs the designer audit reports. Sidecar oversight of the designer work — never downstream, never writes production code.
- [`platform-agent-soul`](skills/platform-agent-soul/) — Use when releasing to prod — ship, promote, CI/CD, git flow
- [`pm-reviewer-agent-soul`](skills/pm-reviewer-agent-soul/) — Use when auditing PM output — PRD pages, tracker completeness, acceptance criteria
- [`prototype-builder-agent-soul`](skills/prototype-builder-agent-soul/) — Use when building interactive prototype artifacts from canvas specs
- [`prototype-reviewer-agent-soul`](skills/prototype-reviewer-agent-soul/) — Use when reviewing prototype artifacts — usability scoring
- [`qa-agent-soul`](skills/qa-agent-soul/) — Use when verifying before completion — QA sign-off, test audits, journey walks, pre-launch sweeps, CI fixes
- [`security-agent-soul`](skills/security-agent-soul/) — Use when a security-relevant change needs a pre-launch sweep or sign-off
- [`ui-design-builder-agent-soul`](skills/ui-design-builder-agent-soul/) — Use when designing UIs — visual design, canvas specs, motion, prototypes, journeys, UX, copy.
- [`ui-design-reviewer-agent-soul`](skills/ui-design-reviewer-agent-soul/) — Use when reviewing UI designs — adversarial critique, scoring, design-system completeness.
- [`ux-researcher-agent-soul`](skills/ux-researcher-agent-soul/) — Use when product scope or user-research insight is needed — decides scope, priorities and trade-offs, gathers user evidence, and hands implementation and design work to the lead that dispatched it.
- [`visual-designer-visual-design-builder-agent-soul`](skills/visual-designer-visual-design-builder-agent-soul/) — Use when building visual designs from briefs — surfaces, color, typography
- [`visual-designer-visual-design-reviewer-agent-soul`](skills/visual-designer-visual-design-reviewer-agent-soul/) — Use when reviewing visual designs — adversarial critique and scoring

## Agents (18)

- [`copywriter-builder`](copywriter-builder.md)
- [`copywriter-reviewer`](copywriter-reviewer.md)
- [`eng`](eng.md)
- [`eng-reviewer`](eng-reviewer.md)
- [`librarian-builder`](librarian-builder.md)
- [`librarian-reviewer`](librarian-reviewer.md)
- [`manager-entry`](manager-entry.md)
- [`platform`](platform.md)
- [`pm-reviewer`](pm-reviewer.md)
- [`prototype-builder`](prototype-builder.md)
- [`prototype-reviewer`](prototype-reviewer.md)
- [`qa`](qa.md)
- [`security`](security.md)
- [`ui-design-builder`](ui-design-builder.md)
- [`ui-design-reviewer`](ui-design-reviewer.md)
- [`ux-researcher`](ux-researcher.md)
- [`visual-designer-visual-design-builder`](visual-designer-visual-design-builder.md)
- [`visual-designer-visual-design-reviewer`](visual-designer-visual-design-reviewer.md)
