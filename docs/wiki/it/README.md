# 96 Toolkit

This wiki explains the **plugins** that make a coding agent work like a small software house.

Each plugin is a distinct role — product, QA, security, platform, DevEx, and more. The tech lead assigns and routes each request to the right role.

Skills speak in concepts; every repo provides its own values. Guard hooks block the costliest mistakes before they happen.

The wiki is curated from `docs/raw_sources/` and from the skills and agents of the plugins themselves.

## Plugin navigation

### `admin` (0 skills)
*(no skills)*

### `copywriting` (4 skills)
- [`copy-building`](skills/copy-building.md)
- [`copy-reviewing`](skills/copy-reviewing.md)
- [`copywriter-builder-agent-soul`](skills/copywriter-builder-agent-soul.md)
- [`copywriter-reviewer-agent-soul`](skills/copywriter-reviewer-agent-soul.md)

### `delivery` (0 skills)
*(no skills)*

### `dev-ex` (17 skills)
- [`analytics-tracking-auditing`](skills/analytics-tracking-auditing.md)
- [`command-skill-aliasing`](skills/command-skill-aliasing.md)
- [`dev-server-starting`](skills/dev-server-starting.md)
- [`enforcement-opportunities-finding`](skills/enforcement-opportunities-finding.md)
- [`exercise-scaffolding`](skills/exercise-scaffolding.md)
- [`feature-mapping`](skills/feature-mapping.md)
- [`git-worktrees-using`](skills/git-worktrees-using.md)
- [`monorepo-health-checking`](skills/monorepo-health-checking.md)
- [`prompt-auditing`](skills/prompt-auditing.md)
- [`questionnaire-sending`](skills/questionnaire-sending.md)
- [`repo-decluttering`](skills/repo-decluttering.md)
- [`skills-naming-rules`](skills/skills-naming-rules.md)
- [`skills-organization-adding`](skills/skills-organization-adding.md)
- [`skills-writing`](skills/skills-writing.md)
- [`text-cutting`](skills/text-cutting.md)
- [`verification-before-completing`](skills/verification-before-completing.md)
- [`wizard-script-writing`](skills/wizard-script-writing.md)

### `documentation` (10 skills)
- [`decision-artifact-creating`](skills/decision-artifact-creating.md)
- [`docs-rules`](skills/docs-rules.md)
- [`handoff-giving`](skills/handoff-giving.md)
- [`librarian-builder-agent-soul`](skills/librarian-builder-agent-soul.md)
- [`librarian-reviewer-agent-soul`](skills/librarian-reviewer-agent-soul.md)
- [`slide-artifact-creating`](skills/slide-artifact-creating.md)
- [`support-article-writing`](skills/support-article-writing.md)
- [`team-message-writing`](skills/team-message-writing.md)
- [`wiki-curating`](skills/wiki-curating.md)
- [`wiki-rules`](skills/wiki-rules.md)

### `engineering` (20 skills)
- [`app-routing-rules`](skills/app-routing-rules.md)
- [`auth-rules`](skills/auth-rules.md)
- [`cache-adding`](skills/cache-adding.md)
- [`component-extracting`](skills/component-extracting.md)
- [`convention-auditing`](skills/convention-auditing.md)
- [`ddd-cqrs-rules`](skills/ddd-cqrs-rules.md)
- [`email-rules`](skills/email-rules.md)
- [`eng-agent-soul`](skills/eng-agent-soul.md)
- [`eng-reviewer-agent-soul`](skills/eng-reviewer-agent-soul.md)
- [`frontend-api-rules`](skills/frontend-api-rules.md)
- [`frontend-craft-rules`](skills/frontend-craft-rules.md)
- [`load-speed-reviewing`](skills/load-speed-reviewing.md)
- [`principles-coding`](skills/principles-coding.md)
- [`react-component-rules`](skills/react-component-rules.md)
- [`security-rules`](skills/security-rules.md)
- [`serverless-rules`](skills/serverless-rules.md)
- [`spec-driven-coding`](skills/spec-driven-coding.md)
- [`storybook-rules`](skills/storybook-rules.md)
- [`typescript-rules`](skills/typescript-rules.md)
- [`zod-schema-rules`](skills/zod-schema-rules.md)

### `guard` (0 skills)
*(no skills)*

### `integrations` (24 skills)
- [`adapters-vocabulary`](skills/adapters-vocabulary.md)
- [`airtable-tables`](skills/airtable-tables.md)
- [`analytics-port`](skills/analytics-port.md)
- [`artifact-claude-generating`](skills/artifact-claude-generating.md)
- [`artifact-local-serving`](skills/artifact-local-serving.md)
- [`artifact-port`](skills/artifact-port.md)
- [`browser-port`](skills/browser-port.md)
- [`chrome-browsing-claude`](skills/chrome-browsing-claude.md)
- [`design-repository-port`](skills/design-repository-port.md)
- [`error-monitor-port`](skills/error-monitor-port.md)
- [`intercom-support`](skills/intercom-support.md)
- [`launchdarkly-flags`](skills/launchdarkly-flags.md)
- [`library-docs-port`](skills/library-docs-port.md)
- [`linear-tracker`](skills/linear-tracker.md)
- [`mobbin-design-repo`](skills/mobbin-design-repo.md)
- [`opendesign-artifact`](skills/opendesign-artifact.md)
- [`os-neo-browser`](skills/os-neo-browser.md)
- [`posthog-analytics`](skills/posthog-analytics.md)
- [`refero-design-repo`](skills/refero-design-repo.md)
- [`sentry-monitoring`](skills/sentry-monitoring.md)
- [`slack-chatting`](skills/slack-chatting.md)
- [`support-inbox-port`](skills/support-inbox-port.md)
- [`tracker-port`](skills/tracker-port.md)
- [`vocabulary-port`](skills/vocabulary-port.md)

### `management` (5 skills)
- [`issue-assigning`](skills/issue-assigning.md)
- [`manager-entry-agent-soul`](skills/manager-entry-agent-soul.md)
- [`role-impersonating`](skills/role-impersonating.md)
- [`roots-composing`](skills/roots-composing.md)
- [`routing-doing`](skills/routing-doing.md)

### `platform` (8 skills)
- [`merge-gating`](skills/merge-gating.md)
- [`migration-schema-persisting`](skills/migration-schema-persisting.md)
- [`platform-agent-soul`](skills/platform-agent-soul.md)
- [`pr-hygiene-gating`](skills/pr-hygiene-gating.md)
- [`preflight-checking`](skills/preflight-checking.md)
- [`releases-releasing`](skills/releases-releasing.md)
- [`satellite-app-linking`](skills/satellite-app-linking.md)
- [`sst-stage-operating`](skills/sst-stage-operating.md)

### `product-research` (13 skills)
- [`cycle-planning`](skills/cycle-planning.md)
- [`feature-evidence-gathering`](skills/feature-evidence-gathering.md)
- [`issue-tracker-creating`](skills/issue-tracker-creating.md)
- [`plan-braining`](skills/plan-braining.md)
- [`plg-generating`](skills/plg-generating.md)
- [`pm-reviewer-agent-soul`](skills/pm-reviewer-agent-soul.md)
- [`practices-emailing`](skills/practices-emailing.md)
- [`prd-reviewing`](skills/prd-reviewing.md)
- [`prd-work-planning`](skills/prd-work-planning.md)
- [`product-context-initializing`](skills/product-context-initializing.md)
- [`product-discovering`](skills/product-discovering.md)
- [`product-researcher-agent-soul`](skills/product-researcher-agent-soul.md)
- [`redesign-briefing`](skills/redesign-briefing.md)

### `qa` (8 skills)
- [`e2e-score-raising`](skills/e2e-score-raising.md)
- [`journey-walking`](skills/journey-walking.md)
- [`qa-agent-soul`](skills/qa-agent-soul.md)
- [`sign-off-giving`](skills/sign-off-giving.md)
- [`test-architecture-rules`](skills/test-architecture-rules.md)
- [`test-suite-auditing`](skills/test-suite-auditing.md)
- [`ui-done-rules`](skills/ui-done-rules.md)
- [`verification-bug-fixing`](skills/verification-bug-fixing.md)

### `release` (0 skills)
*(no skills)*

### `security` (2 skills)
- [`security-agent-soul`](skills/security-agent-soul.md)
- [`sign-off-securing`](skills/sign-off-securing.md)

### `session` (4 skills)
- [`agent-behavior-rules`](skills/agent-behavior-rules.md)
- [`preferences-reading`](skills/preferences-reading.md)
- [`progress-showing`](skills/progress-showing.md)
- [`question-asking`](skills/question-asking.md)

### `triage` (4 skills)
- [`dependabot-triaging`](skills/dependabot-triaging.md)
- [`error-triaging`](skills/error-triaging.md)
- [`inbox-triaging`](skills/inbox-triaging.md)
- [`pr-comment-triaging`](skills/pr-comment-triaging.md)

### `ui-design` (18 skills)
- [`canvas-spec-writing`](skills/canvas-spec-writing.md)
- [`component-library-agent-soul`](skills/component-library-agent-soul.md)
- [`current-ux-auditing`](skills/current-ux-auditing.md)
- [`design-flow-agent-soul`](skills/design-flow-agent-soul.md)
- [`design-system-authoring`](skills/design-system-authoring.md)
- [`journey-flow-designing`](skills/journey-flow-designing.md)
- [`mockup-builder-agent-soul`](skills/mockup-builder-agent-soul.md)
- [`mockup-reviewer-agent-soul`](skills/mockup-reviewer-agent-soul.md)
- [`prototype-builder-agent-soul`](skills/prototype-builder-agent-soul.md)
- [`prototype-designing`](skills/prototype-designing.md)
- [`prototype-planning`](skills/prototype-planning.md)
- [`prototype-reviewer-agent-soul`](skills/prototype-reviewer-agent-soul.md)
- [`ui-copy-rules`](skills/ui-copy-rules.md)
- [`ui-critiquing`](skills/ui-critiquing.md)
- [`ui-design-rules`](skills/ui-design-rules.md)
- [`ui-motion-rules`](skills/ui-motion-rules.md)
- [`ux-researcher-agent-soul`](skills/ux-researcher-agent-soul.md)
- [`ux-rules`](skills/ux-rules.md)

### `visual` (15 skills)
- [`color-rules`](skills/color-rules.md)
- [`design-system-initializing`](skills/design-system-initializing.md)
- [`diagram-designing`](skills/diagram-designing.md)
- [`foundations-rules`](skills/foundations-rules.md)
- [`model-designing`](skills/model-designing.md)
- [`site-ui-refreshing`](skills/site-ui-refreshing.md)
- [`slide-design-rules`](skills/slide-design-rules.md)
- [`typography-rules`](skills/typography-rules.md)
- [`visual-critiquing`](skills/visual-critiquing.md)
- [`visual-design-builder-agent-soul`](skills/visual-design-builder-agent-soul.md)
- [`visual-design-reviewer-agent-soul`](skills/visual-design-reviewer-agent-soul.md)
- [`visual-designing`](skills/visual-designing.md)
- [`visual-direction-agent-soul`](skills/visual-direction-agent-soul.md)
- [`web-design-rules`](skills/web-design-rules.md)
- [`web-page-building`](skills/web-page-building.md)


## Layers

| Layer | Plugins | Purpose |
|---|---|---|
| Domain | `admin`, `copywriting`, `delivery`, `dev-ex`, `documentation`, `engineering`, `management`, `platform`, `integrations`, `product-research`, `qa`, `release`, `security`, `session`, `triage`, `ui-design`, `visual` | Core orchestratable skills — atomic capabilities that use cases compose |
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

- [`admin`](plugins/admin.md) (0 skills)
- [`copywriting`](plugins/copywriting.md) (4 skills)
- [`delivery`](plugins/delivery.md) (0 skills)
- [`dev-ex`](plugins/dev-ex.md) (17 skills)
- [`documentation`](plugins/documentation.md) (10 skills)
- [`engineering`](plugins/engineering.md) (20 skills)
- [`guard`](plugins/guard.md) (0 skills)
- [`integrations`](plugins/integrations.md) (24 skills)
- [`management`](plugins/management.md) (5 skills)
- [`platform`](plugins/platform.md) (8 skills)
- [`product-research`](plugins/product-research.md) (13 skills)
- [`qa`](plugins/qa.md) (8 skills)
- [`release`](plugins/release.md) (0 skills)
- [`security`](plugins/security.md) (2 skills)
- [`session`](plugins/session.md) (4 skills)
- [`triage`](plugins/triage.md) (4 skills)
- [`ui-design`](plugins/ui-design.md) (18 skills)
- [`visual`](plugins/visual.md) (15 skills)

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
- [`mockup-builder`](agents/mockup-builder.md)
- [`mockup-reviewer`](agents/mockup-reviewer.md)
- [`platform`](agents/platform.md)
- [`pm-reviewer`](agents/pm-reviewer.md)
- [`prototype-builder`](agents/prototype-builder.md)
- [`prototype-reviewer`](agents/prototype-reviewer.md)
- [`qa`](agents/qa.md)
- [`security`](agents/security.md)
- [`ux-researcher`](agents/ux-researcher.md)
- [`visual-design-builder`](agents/visual-design-builder.md)
- [`visual-design-reviewer`](agents/visual-design-reviewer.md)
