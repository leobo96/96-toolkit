# 96 Toolkit

This wiki explains the **plugins** that make a coding agent work like a small software house.

Each plugin is a distinct role — product, QA, security, platform, DevEx, and more. The tech lead assigns and routes each request to the right role.

Skills speak in concepts; every repo provides its own values. Guard hooks block the costliest mistakes before they happen.

The wiki is curated from `docs/raw_sources/` and from the skills and agents of the plugins themselves.

## Plugin navigation

### `adapters` (9 skills)
- [`adapters-airtable`](skills/adapters-airtable.md)
- [`adapters-claude-artifact`](skills/adapters-claude-artifact.md)
- [`adapters-intercom`](skills/adapters-intercom.md)
- [`adapters-launchdarkly`](skills/adapters-launchdarkly.md)
- [`adapters-linear`](skills/adapters-linear.md)
- [`adapters-posthog`](skills/adapters-posthog.md)
- [`adapters-sentry`](skills/adapters-sentry.md)
- [`adapters-slack`](skills/adapters-slack.md)
- [`adapters-vocabulary`](skills/adapters-vocabulary.md)

### `admin` (2 skills)
- [`curate-wiki`](skills/curate-wiki.md)
- [`preferences`](skills/preferences.md)

### `application` (20 skills)
- [`use-case-add-content`](skills/use-case-add-content.md)
- [`use-case-bugfix`](skills/use-case-bugfix.md)
- [`use-case-create-feature`](skills/use-case-create-feature.md)
- [`use-case-designer-quality-review`](skills/use-case-designer-quality-review.md)
- [`use-case-docs-consistency-audit`](skills/use-case-docs-consistency-audit.md)
- [`use-case-idea-to-prd`](skills/use-case-idea-to-prd.md)
- [`use-case-nonprod-error-triage`](skills/use-case-nonprod-error-triage.md)
- [`use-case-plan-my-cycle`](skills/use-case-plan-my-cycle.md)
- [`use-case-prd-to-tracker-work`](skills/use-case-prd-to-tracker-work.md)
- [`use-case-prod-error-resolution`](skills/use-case-prod-error-resolution.md)
- [`use-case-prod-error-triage`](skills/use-case-prod-error-triage.md)
- [`use-case-product-flow-coordination`](skills/use-case-product-flow-coordination.md)
- [`use-case-refactor`](skills/use-case-refactor.md)
- [`use-case-refresh-ui`](skills/use-case-refresh-ui.md)
- [`use-case-triage-dependabot`](skills/use-case-triage-dependabot.md)
- [`use-case-triage-inbox`](skills/use-case-triage-inbox.md)
- [`use-case-triage-pr-comments`](skills/use-case-triage-pr-comments.md)
- [`use-case-umbrella-pr-ship`](skills/use-case-umbrella-pr-ship.md)
- [`use-case-write-docs`](skills/use-case-write-docs.md)
- [`use-case-write-support-articles`](skills/use-case-write-support-articles.md)

### `common` (10 skills)
- [`auq`](skills/auq.md)
- [`create-slides-artifact`](skills/create-slides-artifact.md)
- [`decision-artifact`](skills/decision-artifact.md)
- [`dev-servers`](skills/dev-servers.md)
- [`domain-shared-pb`](skills/domain-shared-pb.md)
- [`feature-map`](skills/feature-map.md)
- [`handoff`](skills/handoff.md)
- [`main`](skills/main.md)
- [`whats-next`](skills/whats-next.md)
- [`write-team-messages`](skills/write-team-messages.md)

### `copywriting` (2 skills)
- [`copy-building`](skills/copy-building.md)
- [`copy-reviewing`](skills/copy-reviewing.md)

### `dev-ex` (8 skills)
- [`analytics-tracking-audit`](skills/analytics-tracking-audit.md)
- [`command-to-skill-alias`](skills/command-to-skill-alias.md)
- [`cut-text`](skills/cut-text.md)
- [`domain-dev-ex-add-skills-to-organization`](skills/domain-dev-ex-add-skills-to-organization.md)
- [`domain-dev-ex-declutter-cleanup`](skills/domain-dev-ex-declutter-cleanup.md)
- [`domain-dev-ex-find-enforcement-opportunities`](skills/domain-dev-ex-find-enforcement-opportunities.md)
- [`domain-dev-ex-session-prompt-audit`](skills/domain-dev-ex-session-prompt-audit.md)
- [`monorepo-health-check`](skills/monorepo-health-check.md)

### `documentation` (3 skills)
- [`docs-governance`](skills/docs-governance.md)
- [`rebuild-wiki`](skills/rebuild-wiki.md)
- [`wiki-guidelines`](skills/wiki-guidelines.md)

### `engineering` (17 skills)
- [`product-eng-app-routing-rules`](skills/product-eng-app-routing-rules.md)
- [`product-eng-auth`](skills/product-eng-auth.md)
- [`product-eng-coder-spec-driven`](skills/product-eng-coder-spec-driven.md)
- [`product-eng-coding-principles`](skills/product-eng-coding-principles.md)
- [`product-eng-ddd-cqrs-backend`](skills/product-eng-ddd-cqrs-backend.md)
- [`product-eng-email`](skills/product-eng-email.md)
- [`product-eng-extract-components`](skills/product-eng-extract-components.md)
- [`product-eng-frontend-api-layer`](skills/product-eng-frontend-api-layer.md)
- [`product-eng-frontend-craft-rules`](skills/product-eng-frontend-craft-rules.md)
- [`product-eng-react-component-rules`](skills/product-eng-react-component-rules.md)
- [`product-eng-reviewer-convention-audit`](skills/product-eng-reviewer-convention-audit.md)
- [`product-eng-reviewer-frontend-load-speed`](skills/product-eng-reviewer-frontend-load-speed.md)
- [`product-eng-security-rules`](skills/product-eng-security-rules.md)
- [`product-eng-serverless-backend`](skills/product-eng-serverless-backend.md)
- [`product-eng-storybook-rules`](skills/product-eng-storybook-rules.md)
- [`product-eng-typescript-rules`](skills/product-eng-typescript-rules.md)
- [`product-eng-zod-schema-rules`](skills/product-eng-zod-schema-rules.md)

### `guard` (0 skills)
*(no skills)*

### `management` (5 skills)
- [`agent-behavior-rules`](skills/agent-behavior-rules.md)
- [`assign-issue`](skills/assign-issue.md)
- [`composition-root`](skills/composition-root.md)
- [`impersonate-role`](skills/impersonate-role.md)
- [`routing`](skills/routing.md)

### `platform` (7 skills)
- [`git-flow-release`](skills/git-flow-release.md)
- [`merge-gate`](skills/merge-gate.md)
- [`persisted-schema-migration`](skills/persisted-schema-migration.md)
- [`pr-hygiene-gate`](skills/pr-hygiene-gate.md)
- [`preflight-checks`](skills/preflight-checks.md)
- [`satellite-app-linking`](skills/satellite-app-linking.md)
- [`sst-stage-ops`](skills/sst-stage-ops.md)

### `ports` (6 skills)
- [`port-analytics`](skills/port-analytics.md)
- [`port-error-monitor`](skills/port-error-monitor.md)
- [`port-library-docs`](skills/port-library-docs.md)
- [`port-support-inbox`](skills/port-support-inbox.md)
- [`port-tracker`](skills/port-tracker.md)
- [`port-vocabulary`](skills/port-vocabulary.md)

### `product` (0 skills)
*(no skills)*

### `product-research` (6 skills)
- [`create-tracker-issue`](skills/create-tracker-issue.md)
- [`email-practices`](skills/email-practices.md)
- [`init-product-context`](skills/init-product-context.md)
- [`plg`](skills/plg.md)
- [`reviewing`](skills/reviewing.md)
- [`site-ui-refresh`](skills/site-ui-refresh.md)

### `qa` (8 skills)
- [`ci-failure-fixing`](skills/ci-failure-fixing.md)
- [`debug-bug-fix-verification`](skills/debug-bug-fix-verification.md)
- [`e2e-score-to-max`](skills/e2e-score-to-max.md)
- [`journey-walk`](skills/journey-walk.md)
- [`pre-launch-sweep`](skills/pre-launch-sweep.md)
- [`sign-off`](skills/sign-off.md)
- [`test-architecture-rules`](skills/test-architecture-rules.md)
- [`test-suite-audit`](skills/test-suite-audit.md)

### `security` (2 skills)
- [`security-pre-launch-sweep`](skills/security-pre-launch-sweep.md)
- [`security-sign-off`](skills/security-sign-off.md)

### `souls` (20 skills)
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

### `ui-design` (18 skills)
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
- [`ui-copy-rules`](skills/ui-copy-rules.md)
- [`ui-critique-review`](skills/ui-critique-review.md)
- [`ui-design`](skills/ui-design.md)
- [`ui-motion-rules`](skills/ui-motion-rules.md)
- [`ui-prototype-design`](skills/ui-prototype-design.md)
- [`user-journey-flow-design`](skills/user-journey-flow-design.md)
- [`ux-rules`](skills/ux-rules.md)

### `visual` (8 skills)
- [`color-rules`](skills/color-rules.md)
- [`design-md-model`](skills/design-md-model.md)
- [`foundations-rules`](skills/foundations-rules.md)
- [`slide-design-rules`](skills/slide-design-rules.md)
- [`typography-rules`](skills/typography-rules.md)
- [`visual-critique-review`](skills/visual-critique-review.md)
- [`visual-design`](skills/visual-design.md)
- [`web-design-rules`](skills/web-design-rules.md)


## Layers

| Layer | Plugins | Purpose |
|---|---|---|
| Domain | `copywriting`, `dev-ex`, `documentation`, `engineering`, `management`, `platform`, `ports`, `product-research`, `product`, `qa`, `security`, `common`, `ui-design`, `visual` | Core orchestratable skills — atomic capabilities that use cases compose |
| Application | `application` | Use-case workflows that orchestrate domain skills |
| Infra | `adapters`, `admin`, `guard`, `souls` | Cross-repo adaptation plumbing — adapters, administration, guard, souls |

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

- [`adapters`](plugins/adapters.md) (9 skills)
- [`admin`](plugins/admin.md) (2 skills)
- [`application`](plugins/application.md) (20 skills)
- [`common`](plugins/common.md) (10 skills)
- [`copywriting`](plugins/copywriting.md) (2 skills)
- [`dev-ex`](plugins/dev-ex.md) (8 skills)
- [`documentation`](plugins/documentation.md) (3 skills)
- [`engineering`](plugins/engineering.md) (17 skills)
- [`guard`](plugins/guard.md) (0 skills)
- [`management`](plugins/management.md) (5 skills)
- [`platform`](plugins/platform.md) (7 skills)
- [`ports`](plugins/ports.md) (6 skills)
- [`product`](plugins/product.md) (0 skills)
- [`product-research`](plugins/product-research.md) (6 skills)
- [`qa`](plugins/qa.md) (8 skills)
- [`security`](plugins/security.md) (2 skills)
- [`souls`](plugins/souls.md) (20 skills)
- [`ui-design`](plugins/ui-design.md) (18 skills)
- [`visual`](plugins/visual.md) (8 skills)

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
- [`visual-designer-visual-design-builder`](agents/visual-designer-visual-design-builder.md)
- [`visual-designer-visual-design-reviewer`](agents/visual-designer-visual-design-reviewer.md)
