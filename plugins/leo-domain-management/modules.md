# Modules

A module is a plugin, of one of three kinds, declared in its heading. A **role** module's interface is its agent (or agents): capability aliases that resolve into it name the agent, and its skills are the role's private implementation. A **library** module has no agent facade: its interface is the skill or port an alias names. An **enforced** module exposes nothing to call: hooks and lint rules act on their own. Each section lists what the module provides (its agents and skills; each one's own description says when to use it) and which modules it depends on. Aliases resolve in `registry.md`; this file only describes the composition.

## `leo-infra-administration` (library)

Admin skills for the plugin owner: user-invoked commands (hotfix, ship, promote, backport and more, each with disable-model-invocation: true) and the owner's personal working preferences.

- skill `leo-preferences`

Depends on: none

## `leo-common` (library)

Communication skills: write a handoff note for a human teammate, draft team-channel messages and transactional email copy, and build slide decks as Claude artifacts (audience, message and artifact mechanics; slide design itself is consumed through the `slide-design` dependency).

- skill `leo-create-slides-artifact`
- skill `leo-decision-artifact`
- skill `leo-handoff`
- skill `leo-write-team-messages`

Depends on: none

## `leo-domain-copywriting` (library)

Copywriting skill catalogue: builder/reviewer split for personal-site copy and work notes. Domain skills consumed by copywriter agents in leo-agentic-souls.

- skill `leo-copy-building`
- skill `leo-copy-reviewing`

Depends on: none

## `leo-domain-dev-ex` (role)

DevEx skills: improve agent capabilities, set context, change model mix, codebase health (monorepo, declutter), enforcement discovery.

- agent `leo-dev-ex-reviewer`
- agent `leo-dev-ex`
- skill `leo-domain-dev-ex-add-skills-to-organization`
- skill `leo-analytics-tracking-audit`
- skill `leo-command-to-skill-alias`
- skill `leo-cut-text`
- skill `leo-domain-dev-ex-find-enforcement-opportunities`
- skill `leo-monorepo-health-check`
- skill `leo-domain-dev-ex-declutter-cleanup`
- skill `leo-domain-dev-ex-session-prompt-audit`

Depends on: none

## `leo-domain-engineering` (library)

Engineering skills catalogue: product-engineering rules for backend (serverless, DDD/CQRS), frontend (React, routing, API layer, craft, Storybook), TypeScript and Zod conventions, security rules, coding principles, component extraction, coder spec-driven workflow, and eng reviewer audits.

- skill `leo-product-eng-app-routing-rules`
- skill `leo-product-eng-auth`
- skill `leo-product-eng-coder-spec-driven`
- skill `leo-product-eng-coding-principles`
- skill `leo-product-eng-ddd-cqrs-backend`
- skill `leo-product-eng-email`
- skill `leo-product-eng-extract-components`
- skill `leo-product-eng-frontend-api-layer`
- skill `leo-product-eng-frontend-craft-rules`
- skill `leo-product-eng-react-component-rules`
- skill `leo-product-eng-reviewer-convention-audit`
- skill `leo-product-eng-reviewer-frontend-load-speed`
- skill `leo-product-eng-security-rules`
- skill `leo-product-eng-serverless-backend`
- skill `leo-product-eng-storybook-rules`
- skill `leo-product-eng-typescript-rules`
- skill `leo-product-eng-zod-schema-rules`

Depends on: none

## `leo-infra-guard` (enforced)

Session and tool hooks, workflow guards and Biome lint plugins. No skills, no agents, no registry entry: nothing calls it, it acts on tool calls, lint and test. Independent: it names no other module and no alias resolves into it.

Depends on: none (independent)

## `leo-domain-documentation` (library)

Documentation skills: docs governance — every doc produced is saved in docs/raw_sources/ as the source of truth, and the curate-wiki process reads from raw_sources to keep the wiki updated. Builder/reviewer split: the builder drafts docs from raw sources, the reviewer audits them against governance rules.

- skill `leo-curate-wiki`
- skill `leo-docs-governance`

Depends on: none

## `leo-domain-platform` (library)

Platform and release skills: SST stage ops, cloud infrastructure management, ship PRs, promotion PRs, git flow release, back-port, retarget branch, persisted schema migration — platform/release manager for prod deployments.

- skill `leo-backport`
- skill `leo-git-flow-release`
- skill `leo-hotfix`
- skill `leo-merge-gate`
- skill `leo-persisted-schema-migration`
- skill `leo-pr-hygiene-gate`
- skill `leo-preflight-checks`
- skill `leo-promote`
- skill `leo-retarget-branch`
- skill `leo-satellite-app-linking`
- skill `leo-ship`
- skill `leo-sst-stage-ops`

Depends on: none

## `leo-application` (role)

Product operate & support skills: support articles, error tracker triage, Dependabot, inbox and PR-comment triage — codebase-wide audits and cleanups. Plus the general use-case skills: add content, bugfix, create feature, docs consistency audit, refresh UI, refactor, umbrella PR ship, write docs, designer quality review. Routes each request type to the right domain role.

- skill `leo-use-case-add-content`
- skill `leo-use-case-bugfix`
- skill `leo-use-case-create-feature`
- skill `leo-use-case-designer-quality-review`
- skill `leo-use-case-docs-consistency-audit`
- skill `leo-use-case-nonprod-error-triage`
- skill `leo-use-case-prod-error-resolution`
- skill `leo-use-case-prod-error-triage`
- skill `leo-use-case-prd-to-tracker-work`
- skill `leo-use-case-refactor`
- skill `leo-use-case-refresh-ui`
- skill `leo-use-case-triage-dependabot`
- skill `leo-use-case-triage-inbox`
- skill `leo-use-case-triage-pr-comments`
- skill `leo-use-case-umbrella-pr-ship`
- skill `leo-use-case-write-docs`
- skill `leo-use-case-write-support-articles`
- skill `leo-use-case-idea-to-prd`
- skill `leo-use-case-product-flow-coordination`

Depends on: leo-infra-ports (ports for tracker, support-inbox, error-monitor, library-docs), leo-domain-product-research (product research)

Used by: leo-domain-management (composition root routes request types through use cases)

## `leo-infra-adapters-vocabulary` (library)

Adapter vocabulary for outside systems: adapter-specific concept keys (Linear project key, Sentry org slug, Intercom workspace id) that the repo binds to tools or values once, so each adapter skill works in any repo. Linked to leo-infra-adapters; leo-domain-management remains the only caller of outside ports.

- skill `leo-infra-adapters-vocabulary`

Depends on: none

## `leo-domain-product` (library)

Product platform and product-feature skills: code review conventions, frontend load speed, coder spec-driven workflow, DDD/CQRS backend, serverless backend, frontend API layer, React components, routing, TypeScript/Zod, Storybook, security rules, coding principles, component extraction, scaffold, CI failure fixing, preflight checks, PR hygiene gate.

- skill `leo-product-eng-app-routing-rules`
- skill `leo-product-eng-auth`
- skill `leo-product-eng-coder-spec-driven`
- skill `leo-product-eng-coding-principles`
- skill `leo-product-eng-ddd-cqrs-backend`
- skill `leo-product-eng-email`
- skill `leo-product-eng-extract-components`
- skill `leo-product-eng-frontend-api-layer`
- skill `leo-product-eng-frontend-craft-rules`
- skill `leo-product-eng-react-component-rules`
- skill `leo-product-eng-reviewer-convention-audit`
- skill `leo-product-eng-reviewer-frontend-load-speed`
- skill `leo-product-eng-security-rules`
- skill `leo-product-eng-serverless-backend`
- skill `leo-product-eng-storybook-rules`
- skill `leo-product-eng-typescript-rules`
- skill `leo-product-eng-zod-schema-rules`
- skill `leo-product-eng-scaffold-backend-module`
- skill `leo-ci-failure-fixing`
- skill `leo-preflight-checks`
- skill `leo-pr-hygiene-gate`
- skill `leo-satellite-app-linking`

Depends on: none

## `leo-domain-ui-design` (library)

UI design as a library: design-system rules, tokens, components and contracts, canvas specs, UI copy, motion, prototypes, user-journey flows, UX rules and the adversarial critique review for screens, flows and prototypes.

- skill `leo-domain-ui-design`
- skill `leo-canvas-spec`
- skill `leo-design-system-agents-md`
- skill `leo-design-system-cmp-checks`
- skill `leo-design-system-components`
- skill `leo-design-system-contracts`
- skill `leo-design-system-decision-map`
- skill `leo-design-system-harness`
- skill `leo-design-system-rules`
- skill `leo-design-system-templates`
- skill `leo-design-system-tokens`
- skill `leo-design-system-triage`
- skill `leo-ui-critique-review`
- skill `leo-ui-copy-rules`
- skill `leo-ui-motion-rules`
- skill `leo-ui-prototype-design`
- skill `leo-user-journey-flow-design`
- skill `leo-ux-rules`

Depends on: none

## `leo-domain-product-research` (library)

Product research skills catalogue: idea to PRD, PRD to tracker work, tracker issues, PRODUCT.md context, product email practices, PLG, site UI refresh and PRD review. The `leo-ux-researcher` role is delegated to the `leo-ux-researcher-agent-soul` skill in `leo-infra-souls`.

- skill `leo-create-tracker-issue`
- skill `leo-email-practices`
- skill `leo-use-case-idea-to-prd`
- skill `leo-init-product-context`
- skill `leo-plg`
- skill `leo-use-case-prd-to-tracker-work`
- skill `leo-reviewing`
- skill `leo-site-ui-refresh`

Depends on: none

## `leo-domain-visual` (library)

Visual design shared by every surface, as a library: visual foundations (hierarchy, spacing, surfaces, icons), color rules (OKLCH, contrast, dark mode), typography rules (type scale, leading, fonts), web design rules (surface modes, macrostructure, gates for landing/pricing/docs/blog/portfolio) and slide design rules (sequence, action titles, diagrams, pacing, facts-only lint for decks) and the parallel visual reviewer that is the shared visual critique base for every surface (modes Persuade/Read/Experience/Operate declared before scoring, detector taxonomy, seven-dimension critique); product review potentiates it with an Operate lens in leo-product, and the DESIGN.md init skill that records a project's visual identity layer from its real code.

- skill `leo-foundations-rules`
- skill `leo-color-rules`
- skill `leo-design-md-model`
- skill `leo-typography-rules`
- skill `leo-web-design-rules`
- skill `leo-slide-design-rules`
- skill `leo-visual-critique-review`
- skill `leo-domain-visual-init-design-context`

Depends on: none

## `leo-domain-qa` (library)

Quality assurance skills: independent verification before completion, test architecture and layers, test suite auditing, QA sign-off gate before shipping.

- skill `leo-ci-failure-fixing`
- skill `leo-debug-bug-fix-verification`
- skill `leo-journey-walk`
- skill `leo-pre-launch-sweep`
- skill `leo-sign-off`
- skill `leo-test-architecture-rules`
- skill `leo-test-suite-audit`

Depends on: none

## `leo-domain-management` (library)

Management skills: issue assignment, role impersonation, routing, agent behavior rules, composition root (alias table and modules map).

- skill `leo-assign-issue`
- skill `leo-agent-behavior-rules`
- skill `leo-composition-root`
- skill `leo-impersonate-role`
- skill `leo-routing`

Depends on: none

## `leo-infra-ports` (library)

Port contracts for outside systems: tracker, support-inbox, error-monitor, library-docs, vocabulary and analytics. Defines vendor-neutral operations; the entry shell resolves each port through an adapter skill.

- skill `leo-port-error-monitor`
- skill `leo-port-library-docs`
- skill `leo-port-support-inbox`
- skill `leo-port-tracker`
- skill `leo-port-vocabulary`
- skill `leo-port-analytics`

Depends on: domain modules via alias resolution (registry.md)

Used by: leo-domain-management (composition root calls its port contracts through adapter skills)

## `leo-infra-adapters-vocabulary` (library)

Adapter vocabulary for outside systems: adapter-specific concept keys (Linear project key, Sentry org slug, Intercom workspace id) that the repo binds to tools or values once, so each adapter skill works in any repo. Linked to leo-infra-adapters; leo-domain-management remains the only caller of outside ports.

- skill `leo-infra-adapters-vocabulary`

Depends on: none

## `leo-domain-security` (library)

Security verification skills: pre-launch security sweep, independent security sign-off gate before shipping.

- skill `leo-security-pre-launch-sweep`
- skill `leo-security-sign-off`

Depends on: none

## `leo-infra-adapters` (library)

Real adapter skills for outside systems: one adapter per product (Linear, Intercom, Sentry, LaunchDarkly, Slack, Airtable). Linked to leo-domain-management; leo-domain-management is the only caller.

- skill `leo-infra-adapters-airtable`
- skill `leo-infra-adapters-intercom`
- skill `leo-infra-adapters-launchdarkly`
- skill `leo-infra-adapters-linear`
- skill `leo-infra-adapters-sentry`
- skill `leo-infra-adapters-slack`

Depends on: none

## `leo-common` (library)

Shared rules and conventions that apply to every plugin: engineer roles, dev servers, feature map, what's next.

- skill `leo-dev-servers`
- skill `leo-shared-engineer-roles`
- skill `leo-feature-map`
- skill `leo-whats-next`

Depends on: none

## `leo-infra-souls` (role)

All agent personas — thin composition layers that load skill catalogues from domain plugins.

- agent `leo-manager-entry`
- agent `leo-platform`
- agent `leo-eng`
- agent `leo-eng-reviewer`
- agent `leo-ux-researcher`
- agent `leo-prototype-builder`
- agent `leo-prototype-reviewer`
- agent `leo-pm-reviewer`
- agent `leo-ui-designer-reviewer`
- agent `leo-ui-designer`
- agent `leo-qa`
- agent `leo-security`
- agent `leo-copywriter-builder`
- agent `leo-copywriter-reviewer`
- agent `leo-librarian-builder`
- agent `leo-librarian-reviewer`
- agent `leo-visual-designer-visual-design-builder`
- agent `leo-visual-designer-visual-design-reviewer`
- agent `leo-ui-design-builder`
- agent `leo-ui-design-reviewer`

Depends on: none
