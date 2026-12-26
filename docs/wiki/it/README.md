# 96 Toolkit

This wiki explains the **plugins** that make a coding agent work like a small software house.

Each plugin is a distinct role — product, QA, security, platform, DevEx, and more. The tech lead assigns and routes each request to the right role.

Skills speak in concepts; every repo provides its own values. Guard hooks block the costliest mistakes before they happen.

The wiki is curated from `docs/raw_sources/` and from the skills and agents of the plugins themselves.

## Plugin navigation

### `copywriting` (4 skills)
- [`copy-building`](skills/copy-building.md)
- [`copy-reviewing`](skills/copy-reviewing.md)
- [`copywriter-builder-agent-soul`](skills/copywriter-builder-agent-soul.md)
- [`copywriter-reviewer-agent-soul`](skills/copywriter-reviewer-agent-soul.md)

### `delivery` (7 skills)
- [`use-case-add-content`](skills/use-case-add-content.md)
- [`use-case-bugfix`](skills/use-case-bugfix.md)
- [`use-case-create-feature`](skills/use-case-create-feature.md)
- [`use-case-designer-quality-review`](skills/use-case-designer-quality-review.md)
- [`use-case-refactor`](skills/use-case-refactor.md)
- [`use-case-refresh-ui`](skills/use-case-refresh-ui.md)
- [`use-case-umbrella-pr-ship`](skills/use-case-umbrella-pr-ship.md)

### `dev-ex` (11 skills)
- [`skills-organization-adding`](skills/skills-organization-adding.md)
- [`analytics-tracking-auditing`](skills/analytics-tracking-auditing.md)
- [`command-skill-aliasing`](skills/command-skill-aliasing.md)
- [`text-cutting`](skills/text-cutting.md)
- [`declutter-cleanup`](skills/declutter-cleanup.md)
- [`dev-servers`](skills/dev-servers.md)
- [`feature-map`](skills/feature-map.md)
- [`enforcement-opportunities-finding`](skills/enforcement-opportunities-finding.md)
- [`monorepo-health-check`](skills/monorepo-health-check.md)
- [`resume-e2e-audit`](skills/resume-e2e-audit.md)
- [`prompt-auditing`](skills/prompt-auditing.md)

### `documentation` (13 skills)
- [`slide-artifact-creating`](skills/slide-artifact-creating.md)
- [`curate-wiki`](skills/curate-wiki.md)
- [`decision-artifact-creating`](skills/decision-artifact-creating.md)
- [`docs-rules`](skills/docs-rules.md)
- [`handoff-giving`](skills/handoff-giving.md)
- [`librarian-builder-agent-soul`](skills/librarian-builder-agent-soul.md)
- [`librarian-reviewer-agent-soul`](skills/librarian-reviewer-agent-soul.md)
- [`rebuild-wiki`](skills/rebuild-wiki.md)
- [`use-case-docs-consistency-audit`](skills/use-case-docs-consistency-audit.md)
- [`use-case-write-docs`](skills/use-case-write-docs.md)
- [`use-case-write-support-articles`](skills/use-case-write-support-articles.md)
- [`wiki-rules`](skills/wiki-rules.md)
- [`team-message-writing`](skills/team-message-writing.md)

### `engineering` (19 skills)
- [`app-routing-rules`](skills/app-routing-rules.md)
- [`auth-rules`](skills/auth-rules.md)
- [`spec-driven-coding`](skills/spec-driven-coding.md)
- [`principles-coding`](skills/principles-coding.md)
- [`ddd-cqrs-rules`](skills/ddd-cqrs-rules.md)
- [`email-rules`](skills/email-rules.md)
- [`eng-agent-soul`](skills/eng-agent-soul.md)
- [`eng-reviewer-agent-soul`](skills/eng-reviewer-agent-soul.md)
- [`extract-components`](skills/extract-components.md)
- [`frontend-api-rules`](skills/frontend-api-rules.md)
- [`frontend-craft-rules`](skills/frontend-craft-rules.md)
- [`react-component-rules`](skills/react-component-rules.md)
- [`convention-auditing`](skills/convention-auditing.md)
- [`load-speed-reviewing`](skills/load-speed-reviewing.md)
- [`security-rules`](skills/security-rules.md)
- [`serverless-rules`](skills/serverless-rules.md)
- [`storybook-rules`](skills/storybook-rules.md)
- [`typescript-rules`](skills/typescript-rules.md)
- [`zod-schema-rules`](skills/zod-schema-rules.md)

### `guard` (0 skills)
*(no skills)*

### `integrations` (17 skills)
- [`analytics-port`](skills/analytics-port.md)
- [`posthog-analytics`](skills/posthog-analytics.md)
- [`artifact-claude-generating`](skills/artifact-claude-generating.md)
- [`artifact-local-serving`](skills/artifact-local-serving.md)
- [`artifact-port`](skills/artifact-port.md)
- [`slack-chatting`](skills/slack-chatting.md)
- [`error-monitor-port`](skills/error-monitor-port.md)
- [`sentry-monitoring`](skills/sentry-monitoring.md)
- [`launchdarkly-flags`](skills/launchdarkly-flags.md)
- [`library-docs-port`](skills/library-docs-port.md)
- [`intercom-support`](skills/intercom-support.md)
- [`support-inbox-port`](skills/support-inbox-port.md)
- [`airtable-tables`](skills/airtable-tables.md)
- [`linear-tracker`](skills/linear-tracker.md)
- [`tracker-port`](skills/tracker-port.md)
- [`adapters-vocabulary`](skills/adapters-vocabulary.md)
- [`vocabulary-port`](skills/vocabulary-port.md)

### `management` (5 skills)
- [`issue-assigning`](skills/issue-assigning.md)
- [`roots-composing`](skills/roots-composing.md)
- [`role-impersonating`](skills/role-impersonating.md)
- [`manager-entry-agent-soul`](skills/manager-entry-agent-soul.md)
- [`routing-doing`](skills/routing-doing.md)

### `platform` (8 skills)
- [`releases-releasing`](skills/releases-releasing.md)
- [`merge-gating`](skills/merge-gating.md)
- [`migration-schema-persisting`](skills/migration-schema-persisting.md)
- [`platform-agent-soul`](skills/platform-agent-soul.md)
- [`pr-hygiene-gating`](skills/pr-hygiene-gating.md)
- [`use-case-checks-preflight`](skills/use-case-checks-preflight.md)
- [`satellite-app-linking`](skills/satellite-app-linking.md)
- [`sst-stage-operating`](skills/sst-stage-operating.md)

### `product-research` (12 skills)
- [`issue-tracker-creating`](skills/issue-tracker-creating.md)
- [`practices-emailing`](skills/practices-emailing.md)
- [`init-product-context`](skills/init-product-context.md)
- [`plg-generating`](skills/plg-generating.md)
- [`pm-reviewer-agent-soul`](skills/pm-reviewer-agent-soul.md)
- [`reviewing`](skills/reviewing.md)
- [`use-case-refresh-site-ui`](skills/use-case-refresh-site-ui.md)
- [`use-case-idea-to-prd`](skills/use-case-idea-to-prd.md)
- [`use-case-plan-my-cycle`](skills/use-case-plan-my-cycle.md)
- [`use-case-prd-to-tracker-work`](skills/use-case-prd-to-tracker-work.md)
- [`use-case-product-flow-coordination`](skills/use-case-product-flow-coordination.md)
- [`ux-researcher-agent-soul`](skills/ux-researcher-agent-soul.md)

### `qa` (9 skills)
- [`ci-failure-fixing`](skills/ci-failure-fixing.md)
- [`verification-bug-fixing`](skills/verification-bug-fixing.md)
- [`use-case-e2e-score-to-max`](skills/use-case-e2e-score-to-max.md)
- [`journey-walking`](skills/journey-walking.md)
- [`sweep-pre-launch`](skills/sweep-pre-launch.md)
- [`qa-agent-soul`](skills/qa-agent-soul.md)
- [`sign-off-giving`](skills/sign-off-giving.md)
- [`test-architecture-rules`](skills/test-architecture-rules.md)
- [`test-suite-auditing`](skills/test-suite-auditing.md)

### `release` (0 skills)
*(no skills)*

### `security` (3 skills)
- [`security-agent-soul`](skills/security-agent-soul.md)
- [`security-pre-launch-sweep`](skills/security-pre-launch-sweep.md)
- [`sign-off-securing`](skills/sign-off-securing.md)

### `session` (6 skills)
- [`agent-behavior-rules`](skills/agent-behavior-rules.md)
- [`question-asking`](skills/question-asking.md)
- [`main`](skills/main.md)
- [`preferences-reading`](skills/preferences-reading.md)
- [`progress-showing`](skills/progress-showing.md)
- [`next-optimizing`](skills/next-optimizing.md)

### `triage` (6 skills)
- [`use-case-nonprod-error-triage`](skills/use-case-nonprod-error-triage.md)
- [`use-case-prod-error-resolution`](skills/use-case-prod-error-resolution.md)
- [`use-case-prod-error-triage`](skills/use-case-prod-error-triage.md)
- [`use-case-triage-dependabot`](skills/use-case-triage-dependabot.md)
- [`use-case-triage-inbox`](skills/use-case-triage-inbox.md)
- [`use-case-triage-pr-comments`](skills/use-case-triage-pr-comments.md)

### `ui-design` (24 skills)
- [`canvas-spec-writing`](skills/canvas-spec-writing.md)
- [`agents-md-designing`](skills/agents-md-designing.md)
- [`checks-components-designing`](skills/checks-components-designing.md)
- [`components-designing`](skills/components-designing.md)
- [`contracts-designing`](skills/contracts-designing.md)
- [`decision-map-deciding`](skills/decision-map-deciding.md)
- [`harness-designing`](skills/harness-designing.md)
- [`design-system-rules`](skills/design-system-rules.md)
- [`templates-designing`](skills/templates-designing.md)
- [`tokens-designing`](skills/tokens-designing.md)
- [`triage-designing`](skills/triage-designing.md)
- [`prototype-builder-agent-soul`](skills/prototype-builder-agent-soul.md)
- [`prototype-reviewer-agent-soul`](skills/prototype-reviewer-agent-soul.md)
- [`ui-copy-rules`](skills/ui-copy-rules.md)
- [`ui-critiquing`](skills/ui-critiquing.md)
- [`ui-design-rules`](skills/ui-design-rules.md)
- [`ui-design-builder-agent-soul`](skills/ui-design-builder-agent-soul.md)
- [`ui-template-building`](skills/ui-template-building.md)
- [`ui-design-reviewer-agent-soul`](skills/ui-design-reviewer-agent-soul.md)
- [`ui-design-reviewer-template`](skills/ui-design-reviewer-template.md)
- [`ui-motion-rules`](skills/ui-motion-rules.md)
- [`prototype-designing`](skills/prototype-designing.md)
- [`journey-flow-designing`](skills/journey-flow-designing.md)
- [`ux-rules`](skills/ux-rules.md)

### `visual` (10 skills)
- [`color-rules`](skills/color-rules.md)
- [`model-designing`](skills/model-designing.md)
- [`foundations-rules`](skills/foundations-rules.md)
- [`slide-design-rules`](skills/slide-design-rules.md)
- [`typography-rules`](skills/typography-rules.md)
- [`visual-critiquing`](skills/visual-critiquing.md)
- [`visual-designing`](skills/visual-designing.md)
- [`visual-design-builder-agent-soul`](skills/visual-design-builder-agent-soul.md)
- [`visual-design-reviewer-agent-soul`](skills/visual-design-reviewer-agent-soul.md)
- [`web-design-rules`](skills/web-design-rules.md)


## Layers

| Layer | Plugins | Purpose |
|---|---|---|
| Domain | `copywriting`, `delivery`, `dev-ex`, `documentation`, `engineering`, `management`, `platform`, `integrations`, `product-research`, `qa`, `release`, `security`, `session`, `triage`, `ui-design`, `visual` | Core orchestratable skills — atomic capabilities that use cases compose |
| Infra | `guard` | Cross-repo adaptation plumbing — hooks and lint rules |

## Concepts

- [How the repo evolved](concepts/how-the-repo-evolved.md)
- [Org model](concepts/org-model.md)
- [Policy and mechanism](concepts/policy-and-mechanism.md)
- [Repo vocabulary](concepts/repo-vocabulary.md)
- [Visual design](concepts/visual-designing.md)
- [Skills](concepts/skills.md)
- [Skills by intent](concepts/skills-by-intent.md)

## Domains

- [DevEx](domains/devex.md)
- [Docs & shared skills](domains/docs-and-shared-skills.md)
- [Platform & release](domains/platform-and-release.md)
- [Product ops](domains/product-ops.md)
- [Product team](domains/product-team.md)
- [Quality & security](domains/quality-and-security.md)
- [Tech lead & routing-doing](domains/tech-lead-and-routing.md)

## Infrastructure

- [Guard hooks](infrastructure/guard-hooks.md)
- [Lint & enforcement](infrastructure/lint-and-enforcement.md)
- [Setup & prerequisites](infrastructure/setup-and-prerequisites.md)
- [Tests, evals & releasing](infrastructure/tests-evals-and-releasing.md)

## Plugins

- [`copywriting`](plugins/copywriting.md) (4 skills)
- [`delivery`](plugins/delivery.md) (7 skills)
- [`dev-ex`](plugins/dev-ex.md) (11 skills)
- [`documentation`](plugins/documentation.md) (13 skills)
- [`engineering`](plugins/engineering.md) (19 skills)
- [`guard`](plugins/guard.md) (0 skills)
- [`integrations`](plugins/integrations.md) (17 skills)
- [`management`](plugins/management.md) (5 skills)
- [`platform`](plugins/platform.md) (8 skills)
- [`product-research`](plugins/product-research.md) (12 skills)
- [`qa`](plugins/qa.md) (9 skills)
- [`release`](plugins/release.md) (0 skills)
- [`security`](plugins/security.md) (3 skills)
- [`session`](plugins/session.md) (6 skills)
- [`triage`](plugins/triage.md) (6 skills)
- [`ui-design`](plugins/ui-design.md) (24 skills)
- [`visual`](plugins/visual.md) (10 skills)

## Skills

Every skill is listed under Plugin navigation above, grouped by plugin.

## Agents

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
- [`visual-design-builder`](agents/visual-design-builder.md)
- [`visual-design-reviewer`](agents/visual-design-reviewer.md)
