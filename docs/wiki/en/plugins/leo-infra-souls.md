# leo-infra-souls

## leo-infra-souls

# leo-infra-souls (0.1.0)

Agent souls and personas — thin composition layers that load skill catalogues from domain plugins.

Source: `./plugins/leo-infra-souls`

## Skills (20)

- [`leo-copywriter-builder-agent-soul`](skills/leo-copywriter-builder-agent-soul/) — Use when drafting personal-site copy or work notes from a brief
- [`leo-copywriter-reviewer-agent-soul`](skills/leo-copywriter-reviewer-agent-soul/) — Use when reviewing copy — diagnosis, seven sweeps, reader test, score
- [`leo-eng-agent-soul`](skills/leo-eng-agent-soul/) — Use when implementing backend and frontend code — DDD/CQRS, React, TypeScript
- [`leo-eng-reviewer-agent-soul`](skills/leo-eng-reviewer-agent-soul/) — Use when auditing code diffs against conventions and frontend load speed
- [`leo-librarian-builder-agent-soul`](skills/leo-librarian-builder-agent-soul/) — Use when drafting docs, wiki pages and skill docs from raw sources
- [`leo-librarian-reviewer-agent-soul`](skills/leo-librarian-reviewer-agent-soul/) — Use when auditing docs and wiki pages against docs governance
- [`leo-manager-entry-agent-soul`](skills/leo-manager-entry-agent-soul/) — Use when running the entry shell and tech lead role — sizes and routes the person's request, owns the composition root (alias table, modules map), dispatches to port contracts and use cases, coordinates code review and QA sign-off.
- [`leo-manager-entry-template-design`](skills/leo-manager-entry-template-design/) — Use when designing canvas specs, UI motion, prototypes, journeys and UX rules (template entry). Designer hand: owns UI design work end to end. Designs in canvas first. Outputs leo-template-agentic-design documents for the coder to implement; every output is audited by the design reviewer.
- [`leo-manager-entry-template-design-reviewer`](skills/leo-manager-entry-template-design-reviewer/) — Use when running adversarial design reviews and critiques (template entry). Design-review hand: runs adversarial design reviews and critiques (rendered and usability lenses; the code lens is run by the code reviewer), scores screens, flows and prototypes with an adversarial stance, and outputs the designer audit reports. Sidecar oversight of the designer work — never downstream, never writes production code.
- [`leo-platform-agent-soul`](skills/leo-platform-agent-soul/) — Use when releasing to prod — ship, promote, CI/CD, git flow
- [`leo-pm-reviewer-agent-soul`](skills/leo-pm-reviewer-agent-soul/) — Use when auditing PM output — PRD pages, tracker completeness, acceptance criteria
- [`leo-prototype-builder-agent-soul`](skills/leo-prototype-builder-agent-soul/) — Use when building interactive prototype artifacts from canvas specs
- [`leo-prototype-reviewer-agent-soul`](skills/leo-prototype-reviewer-agent-soul/) — Use when reviewing prototype artifacts — usability scoring
- [`leo-qa-agent-soul`](skills/leo-qa-agent-soul/) — Use when verifying before completion — QA sign-off, test audits, journey walks, pre-launch sweeps, CI fixes
- [`leo-security-agent-soul`](skills/leo-security-agent-soul/) — Use when a security-relevant change needs a pre-launch sweep or sign-off
- [`leo-ui-design-builder-soul`](skills/leo-ui-design-builder-soul/) — Use when designing UIs — visual design, canvas specs, motion, prototypes, journeys, UX, copy.
- [`leo-ui-design-reviewer-soul`](skills/leo-ui-design-reviewer-soul/) — Use when reviewing UI designs — adversarial critique, scoring, design-system completeness.
- [`leo-ux-researcher-agent-soul`](skills/leo-ux-researcher-agent-soul/) — Use when product scope or user-research insight is needed — decides scope, priorities and trade-offs, gathers user evidence, and hands implementation and design work to the lead that dispatched it.
- [`leo-visual-designer-visual-design-builder-agent-soul`](skills/leo-visual-designer-visual-design-builder-agent-soul/) — Use when building visual designs from briefs — surfaces, color, typography
- [`leo-visual-designer-visual-design-reviewer-agent-soul`](skills/leo-visual-designer-visual-design-reviewer-agent-soul/) — Use when reviewing visual designs — adversarial critique and scoring

## Agents (18)

- [`leo-copywriter-builder`](leo-copywriter-builder.md)
- [`leo-copywriter-reviewer`](leo-copywriter-reviewer.md)
- [`leo-eng`](leo-eng.md)
- [`leo-eng-reviewer`](leo-eng-reviewer.md)
- [`leo-librarian-builder`](leo-librarian-builder.md)
- [`leo-librarian-reviewer`](leo-librarian-reviewer.md)
- [`leo-manager-entry`](leo-manager-entry.md)
- [`leo-platform`](leo-platform.md)
- [`leo-pm-reviewer`](leo-pm-reviewer.md)
- [`leo-prototype-builder`](leo-prototype-builder.md)
- [`leo-prototype-reviewer`](leo-prototype-reviewer.md)
- [`leo-qa`](leo-qa.md)
- [`leo-security`](leo-security.md)
- [`leo-ui-design-builder`](leo-ui-design-builder.md)
- [`leo-ui-design-reviewer`](leo-ui-design-reviewer.md)
- [`leo-ux-researcher`](leo-ux-researcher.md)
- [`leo-visual-designer-visual-design-builder`](leo-visual-designer-visual-design-builder.md)
- [`leo-visual-designer-visual-design-reviewer`](leo-visual-designer-visual-design-reviewer.md)


---

## Plugin: `leo-infra-souls`

**20 skill(s):**

- [`leo-copywriter-builder-agent-soul`](skills/leo-copywriter-builder-agent-soul.md)
- [`leo-copywriter-reviewer-agent-soul`](skills/leo-copywriter-reviewer-agent-soul.md)
- [`leo-eng-agent-soul`](skills/leo-eng-agent-soul.md)
- [`leo-eng-reviewer-agent-soul`](skills/leo-eng-reviewer-agent-soul.md)
- [`leo-librarian-builder-agent-soul`](skills/leo-librarian-builder-agent-soul.md)
- [`leo-librarian-reviewer-agent-soul`](skills/leo-librarian-reviewer-agent-soul.md)
- [`leo-manager-entry-agent-soul`](skills/leo-manager-entry-agent-soul.md)
- [`leo-manager-entry-template-design`](skills/leo-manager-entry-template-design.md)
- [`leo-manager-entry-template-design-reviewer`](skills/leo-manager-entry-template-design-reviewer.md)
- [`leo-platform-agent-soul`](skills/leo-platform-agent-soul.md)
- [`leo-pm-reviewer-agent-soul`](skills/leo-pm-reviewer-agent-soul.md)
- [`leo-prototype-builder-agent-soul`](skills/leo-prototype-builder-agent-soul.md)
- [`leo-prototype-reviewer-agent-soul`](skills/leo-prototype-reviewer-agent-soul.md)
- [`leo-qa-agent-soul`](skills/leo-qa-agent-soul.md)
- [`leo-security-agent-soul`](skills/leo-security-agent-soul.md)
- [`leo-ui-design-builder-soul`](skills/leo-ui-design-builder-soul.md)
- [`leo-ui-design-reviewer-soul`](skills/leo-ui-design-reviewer-soul.md)
- [`leo-ux-researcher-agent-soul`](skills/leo-ux-researcher-agent-soul.md)
- [`leo-visual-designer-visual-design-builder-agent-soul`](skills/leo-visual-designer-visual-design-builder-agent-soul.md)
- [`leo-visual-designer-visual-design-reviewer-agent-soul`](skills/leo-visual-designer-visual-design-reviewer-agent-soul.md)
