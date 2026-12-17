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
- [`add-skills-to-organization`](skills/add-skills-to-organization.md)
- [`analytics-tracking-audit`](skills/analytics-tracking-audit.md)
- [`command-to-skill-alias`](skills/command-to-skill-alias.md)
- [`cut-text`](skills/cut-text.md)
- [`declutter-cleanup`](skills/declutter-cleanup.md)
- [`dev-servers`](skills/dev-servers.md)
- [`feature-map`](skills/feature-map.md)
- [`find-enforcement-opportunities`](skills/find-enforcement-opportunities.md)
- [`monorepo-health-check`](skills/monorepo-health-check.md)
- [`resume-e2e-audit`](skills/resume-e2e-audit.md)
- [`session-prompt-audit`](skills/session-prompt-audit.md)

### `documentation` (13 skills)
- [`create-slides-artifact`](skills/create-slides-artifact.md)
- [`curate-wiki`](skills/curate-wiki.md)
- [`decision-artifact`](skills/decision-artifact.md)
- [`docs-governance`](skills/docs-governance.md)
- [`handoff`](skills/handoff.md)
- [`librarian-builder-agent-soul`](skills/librarian-builder-agent-soul.md)
- [`librarian-reviewer-agent-soul`](skills/librarian-reviewer-agent-soul.md)
- [`rebuild-wiki`](skills/rebuild-wiki.md)
- [`use-case-docs-consistency-audit`](skills/use-case-docs-consistency-audit.md)
- [`use-case-write-docs`](skills/use-case-write-docs.md)
- [`use-case-write-support-articles`](skills/use-case-write-support-articles.md)
- [`wiki-guidelines`](skills/wiki-guidelines.md)
- [`write-team-messages`](skills/write-team-messages.md)

### `engineering` (19 skills)
- [`app-routing-rules`](skills/app-routing-rules.md)
- [`auth`](skills/auth.md)
- [`coder-spec-driven`](skills/coder-spec-driven.md)
- [`coding-principles`](skills/coding-principles.md)
- [`ddd-cqrs-backend`](skills/ddd-cqrs-backend.md)
- [`email`](skills/email.md)
- [`eng-agent-soul`](skills/eng-agent-soul.md)
- [`eng-reviewer-agent-soul`](skills/eng-reviewer-agent-soul.md)
- [`extract-components`](skills/extract-components.md)
- [`frontend-api-layer`](skills/frontend-api-layer.md)
- [`frontend-craft-rules`](skills/frontend-craft-rules.md)
- [`react-component-rules`](skills/react-component-rules.md)
- [`reviewer-convention-audit`](skills/reviewer-convention-audit.md)
- [`reviewer-frontend-load-speed`](skills/reviewer-frontend-load-speed.md)
- [`security-rules`](skills/security-rules.md)
- [`serverless-backend`](skills/serverless-backend.md)
- [`storybook-rules`](skills/storybook-rules.md)
- [`typescript-rules`](skills/typescript-rules.md)
- [`zod-schema-rules`](skills/zod-schema-rules.md)

### `guard` (0 skills)
*(no skills)*

### `integrations` (17 skills)
- [`analytics-port`](skills/analytics-port.md)
- [`analytics-posthog`](skills/analytics-posthog.md)
- [`artifact-claude`](skills/artifact-claude.md)
- [`artifact-local`](skills/artifact-local.md)
- [`artifact-port`](skills/artifact-port.md)
- [`chat-slack`](skills/chat-slack.md)
- [`error-monitor-port`](skills/error-monitor-port.md)
- [`error-monitor-sentry`](skills/error-monitor-sentry.md)
- [`feature-flags-launchdarkly`](skills/feature-flags-launchdarkly.md)
- [`library-docs-port`](skills/library-docs-port.md)
- [`support-inbox-intercom`](skills/support-inbox-intercom.md)
- [`support-inbox-port`](skills/support-inbox-port.md)
- [`tables-airtable`](skills/tables-airtable.md)
- [`tracker-linear`](skills/tracker-linear.md)
- [`tracker-port`](skills/tracker-port.md)
- [`vocabulary-adapters`](skills/vocabulary-adapters.md)
- [`vocabulary-port`](skills/vocabulary-port.md)

### `management` (5 skills)
- [`assign-issue`](skills/assign-issue.md)
- [`composition-root`](skills/composition-root.md)
- [`impersonate-role`](skills/impersonate-role.md)
- [`manager-entry-agent-soul`](skills/manager-entry-agent-soul.md)
- [`routing`](skills/routing.md)

### `platform` (8 skills)
- [`git-flow-release`](skills/git-flow-release.md)
- [`merge-gate`](skills/merge-gate.md)
- [`persisted-schema-migration`](skills/persisted-schema-migration.md)
- [`platform-agent-soul`](skills/platform-agent-soul.md)
- [`pr-hygiene-gate`](skills/pr-hygiene-gate.md)
- [`preflight-checks`](skills/preflight-checks.md)
- [`satellite-app-linking`](skills/satellite-app-linking.md)
- [`sst-stage-ops`](skills/sst-stage-ops.md)

### `product-research` (12 skills)
- [`create-tracker-issue`](skills/create-tracker-issue.md)
- [`email-practices`](skills/email-practices.md)
- [`init-product-context`](skills/init-product-context.md)
- [`plg`](skills/plg.md)
- [`pm-reviewer-agent-soul`](skills/pm-reviewer-agent-soul.md)
- [`reviewing`](skills/reviewing.md)
- [`site-ui-refresh`](skills/site-ui-refresh.md)
- [`use-case-idea-to-prd`](skills/use-case-idea-to-prd.md)
- [`use-case-plan-my-cycle`](skills/use-case-plan-my-cycle.md)
- [`use-case-prd-to-tracker-work`](skills/use-case-prd-to-tracker-work.md)
- [`use-case-product-flow-coordination`](skills/use-case-product-flow-coordination.md)
- [`ux-researcher-agent-soul`](skills/ux-researcher-agent-soul.md)

### `qa` (9 skills)
- [`ci-failure-fixing`](skills/ci-failure-fixing.md)
- [`debug-bug-fix-verification`](skills/debug-bug-fix-verification.md)
- [`e2e-score-to-max`](skills/e2e-score-to-max.md)
- [`journey-walk`](skills/journey-walk.md)
- [`pre-launch-sweep`](skills/pre-launch-sweep.md)
- [`qa-agent-soul`](skills/qa-agent-soul.md)
- [`sign-off`](skills/sign-off.md)
- [`test-architecture-rules`](skills/test-architecture-rules.md)
- [`test-suite-audit`](skills/test-suite-audit.md)

### `release` (0 skills)
*(no skills)*

### `security` (3 skills)
- [`security-agent-soul`](skills/security-agent-soul.md)
- [`security-pre-launch-sweep`](skills/security-pre-launch-sweep.md)
- [`security-sign-off`](skills/security-sign-off.md)

### `session` (6 skills)
- [`agent-behavior-rules`](skills/agent-behavior-rules.md)
- [`auq`](skills/auq.md)
- [`main`](skills/main.md)
- [`preferences`](skills/preferences.md)
- [`progress-bar`](skills/progress-bar.md)
- [`whats-next`](skills/whats-next.md)

### `triage` (6 skills)
- [`use-case-nonprod-error-triage`](skills/use-case-nonprod-error-triage.md)
- [`use-case-prod-error-resolution`](skills/use-case-prod-error-resolution.md)
- [`use-case-prod-error-triage`](skills/use-case-prod-error-triage.md)
- [`use-case-triage-dependabot`](skills/use-case-triage-dependabot.md)
- [`use-case-triage-inbox`](skills/use-case-triage-inbox.md)
- [`use-case-triage-pr-comments`](skills/use-case-triage-pr-comments.md)

### `ui-design` (24 skills)
- [`canvas-spec`](skills/canvas-spec.md)
- [`design-system-agents-md`](skills/design-system-agents-md.md)
- [`design-system-cmp-checks`](skills/design-system-cmp-checks.md)
- [`design-system-components`](skills/design-system-components.md)
- [`design-system-contracts`](skills/design-system-contracts.md)
- [`design-system-decision-map`](skills/design-system-decision-map.md)
- [`design-system-harness`](skills/design-system-harness.md)
- [`design-system-rules`](skills/design-system-rules.md)
- [`design-system-templates`](skills/design-system-templates.md)
- [`design-system-tokens`](skills/design-system-tokens.md)
- [`design-system-triage`](skills/design-system-triage.md)
- [`prototype-builder-agent-soul`](skills/prototype-builder-agent-soul.md)
- [`prototype-reviewer-agent-soul`](skills/prototype-reviewer-agent-soul.md)
- [`ui-copy-rules`](skills/ui-copy-rules.md)
- [`ui-critique-review`](skills/ui-critique-review.md)
- [`ui-design`](skills/ui-design.md)
- [`ui-design-builder-agent-soul`](skills/ui-design-builder-agent-soul.md)
- [`ui-design-builder-template`](skills/ui-design-builder-template.md)
- [`ui-design-reviewer-agent-soul`](skills/ui-design-reviewer-agent-soul.md)
- [`ui-design-reviewer-template`](skills/ui-design-reviewer-template.md)
- [`ui-motion-rules`](skills/ui-motion-rules.md)
- [`ui-prototype-design`](skills/ui-prototype-design.md)
- [`user-journey-flow-design`](skills/user-journey-flow-design.md)
- [`ux-rules`](skills/ux-rules.md)

### `visual` (10 skills)
- [`color-rules`](skills/color-rules.md)
- [`design-md-model`](skills/design-md-model.md)
- [`foundations-rules`](skills/foundations-rules.md)
- [`slide-design-rules`](skills/slide-design-rules.md)
- [`typography-rules`](skills/typography-rules.md)
- [`visual-critique-review`](skills/visual-critique-review.md)
- [`visual-design`](skills/visual-design.md)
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
- [Visual design](concepts/visual-design.md)
- [Skills](concepts/skills.md)
- [Skills by intent](concepts/skills-by-intent.md)

## Domains

- [DevEx](domains/devex.md)
- [Docs & shared skills](domains/docs-and-shared-skills.md)
- [Platform & release](domains/platform-and-release.md)
- [Product ops](domains/product-ops.md)
- [Product team](domains/product-team.md)
- [Quality & security](domains/quality-and-security.md)
- [Tech lead & routing](domains/tech-lead-and-routing.md)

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
