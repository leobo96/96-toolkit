# leo-agent-plugins

This wiki explains the **sixteen plugins** that make a coding agent work like a small software house.

Each plugin is a distinct role — product, QA, security, platform, DevEx, and more. The tech lead assigns and routes each request to the right role.

Skills speak in concepts; every repo provides its own values. Guard hooks block the costliest mistakes before they happen.

The wiki is curated from `docs/raw_sources/` and from the skills and agents of the plugins themselves.

## Plugin navigation

### `leo-application` (20 skills)

- [`leo-use-case-add-content`](skills/leo-use-case-add-content/)
- [`leo-use-case-bugfix`](skills/leo-use-case-bugfix/)
- [`leo-use-case-create-feature`](skills/leo-use-case-create-feature/)
- [`leo-use-case-designer-quality-review`](skills/leo-use-case-designer-quality-review/)
- [`leo-use-case-docs-consistency-audit`](skills/leo-use-case-docs-consistency-audit/)
- [`leo-use-case-idea-to-prd`](skills/leo-use-case-idea-to-prd/)
- [`leo-use-case-nonprod-error-triage`](skills/leo-use-case-nonprod-error-triage/)
- [`leo-use-case-plan-my-cycle`](skills/leo-use-case-plan-my-cycle/)
- [`leo-use-case-prd-to-tracker-work`](skills/leo-use-case-prd-to-tracker-work/)
- [`leo-use-case-prod-error-resolution`](skills/leo-use-case-prod-error-resolution/)
- [`leo-use-case-prod-error-triage`](skills/leo-use-case-prod-error-triage/)
- [`leo-use-case-product-flow-coordination`](skills/leo-use-case-product-flow-coordination/)
- [`leo-use-case-refactor`](skills/leo-use-case-refactor/)
- [`leo-use-case-refresh-ui`](skills/leo-use-case-refresh-ui/)
- [`leo-use-case-triage-dependabot`](skills/leo-use-case-triage-dependabot/)
- [`leo-use-case-triage-inbox`](skills/leo-use-case-triage-inbox/)
- [`leo-use-case-triage-pr-comments`](skills/leo-use-case-triage-pr-comments/)
- [`leo-use-case-umbrella-pr-ship`](skills/leo-use-case-umbrella-pr-ship/)
- [`leo-use-case-write-docs`](skills/leo-use-case-write-docs/)
- [`leo-use-case-write-support-articles`](skills/leo-use-case-write-support-articles/)

### `leo-common` (10 skills)

- [`leo-auq`](skills/leo-auq/)
- [`leo-create-slides-artifact`](skills/leo-create-slides-artifact/)
- [`leo-decision-artifact`](skills/leo-decision-artifact/)
- [`leo-dev-servers`](skills/leo-dev-servers/)
- [`leo-domain-shared-pb`](skills/leo-domain-shared-pb/)
- [`leo-feature-map`](skills/leo-feature-map/)
- [`leo-handoff`](skills/leo-handoff/)
- [`leo-main`](skills/leo-main/)
- [`leo-whats-next`](skills/leo-whats-next/)
- [`leo-write-team-messages`](skills/leo-write-team-messages/)

### `leo-domain-copywriting` (2 skills)

- [`leo-copy-building`](skills/leo-copy-building/)
- [`leo-copy-reviewing`](skills/leo-copy-reviewing/)

### `leo-domain-dev-ex` (8 skills)

- [`leo-analytics-tracking-audit`](skills/leo-analytics-tracking-audit/)
- [`leo-command-to-skill-alias`](skills/leo-command-to-skill-alias/)
- [`leo-cut-text`](skills/leo-cut-text/)
- [`leo-domain-dev-ex-add-skills-to-organization`](skills/leo-domain-dev-ex-add-skills-to-organization/)
- [`leo-domain-dev-ex-declutter-cleanup`](skills/leo-domain-dev-ex-declutter-cleanup/)
- [`leo-domain-dev-ex-find-enforcement-opportunities`](skills/leo-domain-dev-ex-find-enforcement-opportunities/)
- [`leo-domain-dev-ex-session-prompt-audit`](skills/leo-domain-dev-ex-session-prompt-audit/)
- [`leo-monorepo-health-check`](skills/leo-monorepo-health-check/)

### `leo-domain-documentation` (3 skills)

- [`leo-docs-governance`](skills/leo-docs-governance/)
- [`leo-rebuild-wiki`](skills/leo-rebuild-wiki/)
- [`leo-wiki-guidelines`](skills/leo-wiki-guidelines/)

### `leo-domain-engineering` (17 skills)

- [`leo-product-eng-app-routing-rules`](skills/leo-product-eng-app-routing-rules/)
- [`leo-product-eng-auth`](skills/leo-product-eng-auth/)
- [`leo-product-eng-coder-spec-driven`](skills/leo-product-eng-coder-spec-driven/)
- [`leo-product-eng-coding-principles`](skills/leo-product-eng-coding-principles/)
- [`leo-product-eng-ddd-cqrs-backend`](skills/leo-product-eng-ddd-cqrs-backend/)
- [`leo-product-eng-email`](skills/leo-product-eng-email/)
- [`leo-product-eng-extract-components`](skills/leo-product-eng-extract-components/)
- [`leo-product-eng-frontend-api-layer`](skills/leo-product-eng-frontend-api-layer/)
- [`leo-product-eng-frontend-craft-rules`](skills/leo-product-eng-frontend-craft-rules/)
- [`leo-product-eng-react-component-rules`](skills/leo-product-eng-react-component-rules/)
- [`leo-product-eng-reviewer-convention-audit`](skills/leo-product-eng-reviewer-convention-audit/)
- [`leo-product-eng-reviewer-frontend-load-speed`](skills/leo-product-eng-reviewer-frontend-load-speed/)
- [`leo-product-eng-security-rules`](skills/leo-product-eng-security-rules/)
- [`leo-product-eng-serverless-backend`](skills/leo-product-eng-serverless-backend/)
- [`leo-product-eng-storybook-rules`](skills/leo-product-eng-storybook-rules/)
- [`leo-product-eng-typescript-rules`](skills/leo-product-eng-typescript-rules/)
- [`leo-product-eng-zod-schema-rules`](skills/leo-product-eng-zod-schema-rules/)

### `leo-domain-management` (5 skills)

- [`leo-agent-behavior-rules`](skills/leo-agent-behavior-rules/)
- [`leo-assign-issue`](skills/leo-assign-issue/)
- [`leo-composition-root`](skills/leo-composition-root/)
- [`leo-impersonate-role`](skills/leo-impersonate-role/)
- [`leo-routing`](skills/leo-routing/)

### `leo-domain-platform` (7 skills)

- [`leo-git-flow-release`](skills/leo-git-flow-release/)
- [`leo-merge-gate`](skills/leo-merge-gate/)
- [`leo-persisted-schema-migration`](skills/leo-persisted-schema-migration/)
- [`leo-pr-hygiene-gate`](skills/leo-pr-hygiene-gate/)
- [`leo-preflight-checks`](skills/leo-preflight-checks/)
- [`leo-satellite-app-linking`](skills/leo-satellite-app-linking/)
- [`leo-sst-stage-ops`](skills/leo-sst-stage-ops/)

### `leo-domain-product-research` (6 skills)

- [`leo-create-tracker-issue`](skills/leo-create-tracker-issue/)
- [`leo-email-practices`](skills/leo-email-practices/)
- [`leo-init-product-context`](skills/leo-init-product-context/)
- [`leo-plg`](skills/leo-plg/)
- [`leo-reviewing`](skills/leo-reviewing/)
- [`leo-site-ui-refresh`](skills/leo-site-ui-refresh/)

### `leo-domain-qa` (7 skills)

- [`leo-ci-failure-fixing`](skills/leo-ci-failure-fixing/)
- [`leo-debug-bug-fix-verification`](skills/leo-debug-bug-fix-verification/)
- [`leo-journey-walk`](skills/leo-journey-walk/)
- [`leo-pre-launch-sweep`](skills/leo-pre-launch-sweep/)
- [`leo-sign-off`](skills/leo-sign-off/)
- [`leo-test-architecture-rules`](skills/leo-test-architecture-rules/)
- [`leo-test-suite-audit`](skills/leo-test-suite-audit/)

### `leo-domain-security` (2 skills)

- [`leo-security-pre-launch-sweep`](skills/leo-security-pre-launch-sweep/)
- [`leo-security-sign-off`](skills/leo-security-sign-off/)

### `leo-domain-ui-design` (18 skills)

- [`leo-canvas-spec`](skills/leo-canvas-spec/)
- [`leo-design-system-agents-md`](skills/leo-design-system-agents-md/)
- [`leo-design-system-cmp-checks`](skills/leo-design-system-cmp-checks/)
- [`leo-design-system-components`](skills/leo-design-system-components/)
- [`leo-design-system-contracts`](skills/leo-design-system-contracts/)
- [`leo-design-system-decision-map`](skills/leo-design-system-decision-map/)
- [`leo-design-system-harness`](skills/leo-design-system-harness/)
- [`leo-design-system-rules`](skills/leo-design-system-rules/)
- [`leo-design-system-templates`](skills/leo-design-system-templates/)
- [`leo-design-system-tokens`](skills/leo-design-system-tokens/)
- [`leo-design-system-triage`](skills/leo-design-system-triage/)
- [`leo-domain-ui-design`](skills/leo-domain-ui-design/)
- [`leo-ui-copy-rules`](skills/leo-ui-copy-rules/)
- [`leo-ui-critique-review`](skills/leo-ui-critique-review/)
- [`leo-ui-motion-rules`](skills/leo-ui-motion-rules/)
- [`leo-ui-prototype-design`](skills/leo-ui-prototype-design/)
- [`leo-user-journey-flow-design`](skills/leo-user-journey-flow-design/)
- [`leo-ux-rules`](skills/leo-ux-rules/)

### `leo-domain-visual` (7 skills)

- [`leo-color-rules`](skills/leo-color-rules/)
- [`leo-foundations-rules`](skills/leo-foundations-rules/)
- [`leo-slide-design-rules`](skills/leo-slide-design-rules/)
- [`leo-typography-rules`](skills/leo-typography-rules/)
- [`leo-visual-critique-review`](skills/leo-visual-critique-review/)
- [`leo-visual-design`](skills/leo-visual-design/)
- [`leo-web-design-rules`](skills/leo-web-design-rules/)

### `leo-infra-adapters` (9 skills)

- [`leo-adapters-airtable`](skills/leo-adapters-airtable/)
- [`leo-adapters-claude-artifact`](skills/leo-adapters-claude-artifact/)
- [`leo-adapters-intercom`](skills/leo-adapters-intercom/)
- [`leo-adapters-launchdarkly`](skills/leo-adapters-launchdarkly/)
- [`leo-adapters-linear`](skills/leo-adapters-linear/)
- [`leo-adapters-posthog`](skills/leo-adapters-posthog/)
- [`leo-adapters-sentry`](skills/leo-adapters-sentry/)
- [`leo-adapters-slack`](skills/leo-adapters-slack/)
- [`leo-adapters-vocabulary`](skills/leo-adapters-vocabulary/)

### `leo-infra-administration` (42 skills)

- [`leo-add-rule`](skills/leo-add-rule/)
- [`leo-add-skills-to-organization`](skills/leo-add-skills-to-organization/)
- [`leo-backport`](skills/leo-backport/)
- [`leo-create-tracker-issue`](skills/leo-create-tracker-issue/)
- [`leo-curate-wiki`](skills/leo-curate-wiki/)
- [`leo-extract-components`](skills/leo-extract-components/)
- [`leo-find-enforcement-opportunities`](skills/leo-find-enforcement-opportunities/)
- [`leo-hotfix`](skills/leo-hotfix/)
- [`leo-init-design`](skills/leo-init-design/)
- [`leo-init-product`](skills/leo-init-product/)
- [`leo-preferences`](skills/leo-preferences/)
- [`leo-promote`](skills/leo-promote/)
- [`leo-retarget-branch`](skills/leo-retarget-branch/)
- [`leo-session-prompt-audit`](skills/leo-session-prompt-audit/)
- [`leo-ship`](skills/leo-ship/)
- [`leo-triage-dependabot`](skills/leo-triage-dependabot/)
- [`leo-triage-inbox`](skills/leo-triage-inbox/)
- [`leo-triage-pr-comments`](skills/leo-triage-pr-comments/)
- [`leo-triage-sentry-nonprod`](skills/leo-triage-sentry-nonprod/)
- [`leo-triage-sentry-prod`](skills/leo-triage-sentry-prod/)
- [`auq`](skills/auq/)
- [`leo-add-rule`](skills/leo-add-rule/)
- [`leo-add-skills-to-organization`](skills/leo-add-skills-to-organization/)
- [`leo-backport`](skills/leo-backport/)
- [`leo-create-tracker-issue`](skills/leo-create-tracker-issue/)
- [`leo-curate-wiki`](skills/leo-curate-wiki/)
- [`leo-extract-components`](skills/leo-extract-components/)
- [`leo-find-enforcement-opportunities`](skills/leo-find-enforcement-opportunities/)
- [`leo-hotfix`](skills/leo-hotfix/)
- [`leo-init-product`](skills/leo-init-product/)
- [`leo-plan-my-cycle`](skills/leo-plan-my-cycle/)
- [`leo-promote`](skills/leo-promote/)
- [`leo-retarget-branch`](skills/leo-retarget-branch/)
- [`leo-session-prompt-audit`](skills/leo-session-prompt-audit/)
- [`leo-ship`](skills/leo-ship/)
- [`leo-triage-dependabot`](skills/leo-triage-dependabot/)
- [`leo-triage-inbox`](skills/leo-triage-inbox/)
- [`leo-triage-pr-comments`](skills/leo-triage-pr-comments/)
- [`leo-triage-sentry-nonprod`](skills/leo-triage-sentry-nonprod/)
- [`leo-triage-sentry-prod`](skills/leo-triage-sentry-prod/)
- [`leo-whats-next`](skills/leo-whats-next/)
- [`main`](skills/main/)

### `leo-infra-ports` (6 skills)

- [`leo-port-analytics`](skills/leo-port-analytics/)
- [`leo-port-error-monitor`](skills/leo-port-error-monitor/)
- [`leo-port-library-docs`](skills/leo-port-library-docs/)
- [`leo-port-support-inbox`](skills/leo-port-support-inbox/)
- [`leo-port-tracker`](skills/leo-port-tracker/)
- [`leo-port-vocabulary`](skills/leo-port-vocabulary/)

### `leo-infra-souls` (20 skills)

- [`leo-copywriter-builder-agent-soul`](skills/leo-copywriter-builder-agent-soul/)
- [`leo-copywriter-reviewer-agent-soul`](skills/leo-copywriter-reviewer-agent-soul/)
- [`leo-eng-agent-soul`](skills/leo-eng-agent-soul/)
- [`leo-eng-reviewer-agent-soul`](skills/leo-eng-reviewer-agent-soul/)
- [`leo-librarian-builder-agent-soul`](skills/leo-librarian-builder-agent-soul/)
- [`leo-librarian-reviewer-agent-soul`](skills/leo-librarian-reviewer-agent-soul/)
- [`leo-manager-entry-agent-soul`](skills/leo-manager-entry-agent-soul/)
- [`leo-manager-entry-template-design`](skills/leo-manager-entry-template-design/)
- [`leo-manager-entry-template-design-reviewer`](skills/leo-manager-entry-template-design-reviewer/)
- [`leo-platform-agent-soul`](skills/leo-platform-agent-soul/)
- [`leo-pm-reviewer-agent-soul`](skills/leo-pm-reviewer-agent-soul/)
- [`leo-prototype-builder-agent-soul`](skills/leo-prototype-builder-agent-soul/)
- [`leo-prototype-reviewer-agent-soul`](skills/leo-prototype-reviewer-agent-soul/)
- [`leo-qa-agent-soul`](skills/leo-qa-agent-soul/)
- [`leo-security-agent-soul`](skills/leo-security-agent-soul/)
- [`leo-ui-design-builder-soul`](skills/leo-ui-design-builder-soul/)
- [`leo-ui-design-reviewer-soul`](skills/leo-ui-design-reviewer-soul/)
- [`leo-ux-researcher-agent-soul`](skills/leo-ux-researcher-agent-soul/)
- [`leo-visual-designer-visual-design-builder-agent-soul`](skills/leo-visual-designer-visual-design-builder-agent-soul/)
- [`leo-visual-designer-visual-design-reviewer-agent-soul`](skills/leo-visual-designer-visual-design-reviewer-agent-soul/)

## Layers

| Layer | Prefix | Purpose |
|---|---|---|
| Domain | `leo-domain-*` | Core orchestratable skills — atomic capabilities that use cases compose |
| Application | `leo-application` | Use-case workflows that orchestrate domain skills |
| Infra | `leo-infra-*` | Cross-repo adaptation plumbing — adapters, administration, guard, souls |

## Concepts

- [How the repo evolved](concepts/how-the-repo-evolved.md)
- [Org model](concepts/org-model.md)
- [Policy and mechanism](concepts/policy-and-mechanism.md)
- [Repo vocabulary](concepts/repo-vocabulary.md)
- [Visual design](concepts/visual-design.md)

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
