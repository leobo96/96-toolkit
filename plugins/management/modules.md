# Modules

A module is a plugin, of one of three kinds, declared in its heading. A **role** module's interface is its agent (or agents): capability aliases that resolve into it name the agent, and its skills are the role's private implementation. A **library** module has no agent facade: its interface is the skill or port an alias names. An **enforced** module exposes nothing to call: hooks and lint rules act on their own. Each section lists what the module provides (its agents and skills; each one's own description says when to use it) and which modules it depends on. Aliases resolve in `registry.md`; this file only describes the composition.

## `admin` (library)

Admin skills for the plugin owner: user-invoked commands (hotfix, ship, promote, backport and more, each with disable-model-invocation: true) and the owner's personal working preferences.

- skill `preferences`

Depends on: none

## `common` (library)

Communication skills: write a handoff note for a human teammate, draft team-channel messages and transactional email copy, and build slide decks as Claude artifacts (audience, message and artifact mechanics; slide design itself is consumed through the `slide-design` dependency).

- skill `create-slides-artifact`
- skill `decision-artifact`
- skill `handoff`
- skill `write-team-messages`

Depends on: none

## `copywriting` (library)

Copywriting skill catalogue: builder/reviewer split for personal-site copy and work notes. Domain skills consumed by copywriter agents in agentic-souls.

- skill `copy-building`
- skill `copy-reviewing`

Depends on: none

## `dev-ex` (library)

DevEx skills: improve agent capabilities, set context, change model mix, codebase health (monorepo, declutter), enforcement discovery.

- skill `domain-dev-ex-add-skills-to-organization`
- skill `analytics-tracking-audit`
- skill `command-to-skill-alias`
- skill `cut-text`
- skill `domain-dev-ex-find-enforcement-opportunities`
- skill `monorepo-health-check`
- skill `domain-dev-ex-declutter-cleanup`
- skill `domain-dev-ex-session-prompt-audit`

Depends on: none

## `engineering` (library)

Engineering skills catalogue: product-engineering rules for backend (serverless, DDD/CQRS), frontend (React, routing, API layer, craft, Storybook), TypeScript and Zod conventions, security rules, coding principles, component extraction, coder spec-driven workflow, and eng reviewer audits.

- skill `product-eng-app-routing-rules`
- skill `product-eng-auth`
- skill `product-eng-coder-spec-driven`
- skill `product-eng-coding-principles`
- skill `product-eng-ddd-cqrs-backend`
- skill `product-eng-email`
- skill `product-eng-extract-components`
- skill `product-eng-frontend-api-layer`
- skill `product-eng-frontend-craft-rules`
- skill `product-eng-react-component-rules`
- skill `product-eng-reviewer-convention-audit`
- skill `product-eng-reviewer-frontend-load-speed`
- skill `product-eng-security-rules`
- skill `product-eng-serverless-backend`
- skill `product-eng-storybook-rules`
- skill `product-eng-typescript-rules`
- skill `product-eng-zod-schema-rules`

Depends on: none

## `guard` (enforced)

Session and tool hooks, workflow guards and Biome lint plugins. No skills, no agents, no registry entry: nothing calls it, it acts on tool calls, lint and test. Independent: it names no other module and no alias resolves into it.

Depends on: none (independent)

## `documentation` (library)

Documentation skills: docs governance — every doc produced is saved in docs/raw_sources/ as the source of truth, and the curate-wiki process reads from raw_sources to keep the wiki updated. Builder/reviewer split: the builder drafts docs from raw sources, the reviewer audits them against governance rules.

- skill `curate-wiki`
- skill `docs-governance`

Depends on: none

## `platform` (library)

Platform and release skills: SST stage ops, cloud infrastructure management, ship PRs, promotion PRs, git flow release, back-port, retarget branch, persisted schema migration — platform/release manager for prod deployments.

- skill `backport`
- skill `git-flow-release`
- skill `hotfix`
- skill `merge-gate`
- skill `persisted-schema-migration`
- skill `pr-hygiene-gate`
- skill `preflight-checks`
- skill `promote`
- skill `retarget-branch`
- skill `satellite-app-linking`
- skill `ship`
- skill `sst-stage-ops`

Depends on: none

## `application` (role)

Product operate & support skills: support articles — codebase-wide audits and cleanups. Plus the general use-case skills: add content, bugfix, create feature, docs consistency audit, refresh UI, refactor, umbrella PR ship, write docs, designer quality review. Routes each request type to the right domain role.

- skill `use-case-add-content`
- skill `use-case-bugfix`
- skill `use-case-create-feature`
- skill `use-case-designer-quality-review`
- skill `use-case-docs-consistency-audit`
- skill `use-case-prd-to-tracker-work`
- skill `use-case-refactor`
- skill `use-case-refresh-ui`
- skill `use-case-umbrella-pr-ship`
- skill `use-case-write-docs`
- skill `use-case-write-support-articles`
- skill `use-case-idea-to-prd`
- skill `use-case-product-flow-coordination`

Depends on: ports (ports for tracker, support-inbox, error-monitor, library-docs), product-research (product research)

Used by: management (composition root routes request types through use cases)

## `infra-adapters-vocabulary` (library)

Adapter vocabulary for outside systems: adapter-specific concept keys (Linear project key, Sentry org slug, Intercom workspace id) that the repo binds to tools or values once, so each adapter skill works in any repo. Linked to adapters; management remains the only caller of outside ports.

- skill `infra-adapters-vocabulary`

Depends on: none

## `product` (library)

Product platform and product-feature skills: code review conventions, frontend load speed, coder spec-driven workflow, DDD/CQRS backend, serverless backend, frontend API layer, React components, routing, TypeScript/Zod, Storybook, security rules, coding principles, component extraction, scaffold, CI failure fixing, preflight checks, PR hygiene gate.

- skill `product-eng-app-routing-rules`
- skill `product-eng-auth`
- skill `product-eng-coder-spec-driven`
- skill `product-eng-coding-principles`
- skill `product-eng-ddd-cqrs-backend`
- skill `product-eng-email`
- skill `product-eng-extract-components`
- skill `product-eng-frontend-api-layer`
- skill `product-eng-frontend-craft-rules`
- skill `product-eng-react-component-rules`
- skill `product-eng-reviewer-convention-audit`
- skill `product-eng-reviewer-frontend-load-speed`
- skill `product-eng-security-rules`
- skill `product-eng-serverless-backend`
- skill `product-eng-storybook-rules`
- skill `product-eng-typescript-rules`
- skill `product-eng-zod-schema-rules`
- skill `product-eng-scaffold-backend-module`
- skill `ci-failure-fixing`
- skill `preflight-checks`
- skill `pr-hygiene-gate`
- skill `satellite-app-linking`

Depends on: none

## `release` (library)

Release commands for the plugin owner: ship, promote, backport, hotfix and retarget a branch. User-invoked only (disable-model-invocation: true); each aliases the platform skill that holds the rules.

- command `backport`
- command `hotfix`
- command `promote`
- command `retarget-branch`
- command `ship`

Depends on: none

## `triage` (library)

Triage slice: the unresolved prod and non-prod error-monitoring issues, Dependabot PRs, PR review comments and the combined inbox, each ending in a verdict or a tracker issue. Includes the user-invoked triage commands.

- skill `use-case-nonprod-error-triage`
- skill `use-case-prod-error-resolution`
- skill `use-case-prod-error-triage`
- skill `use-case-triage-dependabot`
- skill `use-case-triage-inbox`
- skill `use-case-triage-pr-comments`
- command `triage-dependabot`
- command `triage-inbox`
- command `triage-pr-comments`
- command `triage-sentry-nonprod`
- command `triage-sentry-prod`

Depends on: ports (ports for tracker, support-inbox, error-monitor, library-docs)

## `ui-design` (library)

UI design as a library: design-system rules, tokens, components and contracts, canvas specs, UI copy, motion, prototypes, user-journey flows, UX rules and the adversarial critique review for screens, flows and prototypes.

- skill `ui-design`
- skill `canvas-spec`
- skill `design-system-agents-md`
- skill `design-system-cmp-checks`
- skill `design-system-components`
- skill `design-system-contracts`
- skill `design-system-decision-map`
- skill `design-system-harness`
- skill `design-system-rules`
- skill `design-system-templates`
- skill `design-system-tokens`
- skill `design-system-triage`
- skill `ui-critique-review`
- skill `ui-copy-rules`
- skill `ui-motion-rules`
- skill `ui-prototype-design`
- skill `user-journey-flow-design`
- skill `ux-rules`

Depends on: none

## `product-research` (library)

Product research skills catalogue: idea to PRD, PRD to tracker work, tracker issues, PRODUCT.md context, product email practices, PLG, site UI refresh and PRD review. The `ux-researcher` role is delegated to the `ux-researcher-agent-soul` skill in `souls`.

- skill `create-tracker-issue`
- skill `email-practices`
- skill `use-case-idea-to-prd`
- skill `init-product-context`
- skill `plg`
- skill `use-case-prd-to-tracker-work`
- skill `reviewing`
- skill `site-ui-refresh`

Depends on: none

## `visual` (library)

Visual design shared by every surface, as a library: visual foundations (hierarchy, spacing, surfaces, icons), color rules (OKLCH, contrast, dark mode), typography rules (type scale, leading, fonts), web design rules (surface modes, macrostructure, gates for landing/pricing/docs/blog/portfolio) and slide design rules (sequence, action titles, diagrams, pacing, facts-only lint for decks) and the parallel visual reviewer that is the shared visual critique base for every surface (modes Persuade/Read/Experience/Operate declared before scoring, detector taxonomy, seven-dimension critique); product review potentiates it with an Operate lens in product, and the DESIGN.md init skill that records a project's visual identity layer from its real code.

- skill `foundations-rules`
- skill `color-rules`
- skill `design-md-model`
- skill `typography-rules`
- skill `web-design-rules`
- skill `slide-design-rules`
- skill `visual-critique-review`
- skill `domain-visual-init-design-context`

Depends on: none

## `qa` (library)

Quality assurance skills: independent verification before completion, test architecture and layers, test suite auditing, QA sign-off gate before shipping.

- skill `ci-failure-fixing`
- skill `debug-bug-fix-verification`
- skill `journey-walk`
- skill `pre-launch-sweep`
- skill `sign-off`
- skill `test-architecture-rules`
- skill `test-suite-audit`

Depends on: none

## `management` (library)

Management skills: issue assignment, role impersonation, routing, agent behavior rules, composition root (alias table and modules map).

- skill `assign-issue`
- skill `agent-behavior-rules`
- skill `composition-root`
- skill `impersonate-role`
- skill `routing`

Depends on: none

## `ports` (library)

Port contracts for outside systems: tracker, support-inbox, error-monitor, library-docs, vocabulary and analytics. Defines vendor-neutral operations; the entry shell resolves each port through an adapter skill.

- skill `port-error-monitor`
- skill `port-library-docs`
- skill `port-support-inbox`
- skill `port-tracker`
- skill `port-vocabulary`
- skill `port-analytics`

Depends on: domain modules via alias resolution (registry.md)

Used by: management (composition root calls its port contracts through adapter skills)

## `infra-adapters-vocabulary` (library)

Adapter vocabulary for outside systems: adapter-specific concept keys (Linear project key, Sentry org slug, Intercom workspace id) that the repo binds to tools or values once, so each adapter skill works in any repo. Linked to adapters; management remains the only caller of outside ports.

- skill `infra-adapters-vocabulary`

Depends on: none

## `security` (library)

Security verification skills: pre-launch security sweep, independent security sign-off gate before shipping.

- skill `security-pre-launch-sweep`
- skill `security-sign-off`

Depends on: none

## `adapters` (library)

Real adapter skills for outside systems: one adapter per product (Linear, Intercom, Sentry, LaunchDarkly, Slack, Airtable). Linked to management; management is the only caller.

- skill `infra-adapters-airtable`
- skill `infra-adapters-intercom`
- skill `infra-adapters-launchdarkly`
- skill `infra-adapters-linear`
- skill `infra-adapters-sentry`
- skill `infra-adapters-slack`

Depends on: none

## `common` (library)

Shared rules and conventions that apply to every plugin: engineer roles, dev servers, feature map, what's next.

- skill `dev-servers`
- skill `shared-engineer-roles`
- skill `feature-map`
- skill `whats-next`

Depends on: none

## `souls` (role)

All agent personas — thin composition layers that load skill catalogues from domain plugins.

- agent `manager-entry`
- agent `platform`
- agent `eng`
- agent `eng-reviewer`
- agent `ux-researcher`
- agent `prototype-builder`
- agent `prototype-reviewer`
- agent `pm-reviewer`
- agent `ui-designer-reviewer`
- agent `ui-designer`
- agent `qa`
- agent `security`
- agent `copywriter-builder`
- agent `copywriter-reviewer`
- agent `librarian-builder`
- agent `librarian-reviewer`
- agent `visual-designer-visual-design-builder`
- agent `visual-designer-visual-design-reviewer`
- agent `ui-design-builder`
- agent `ui-design-reviewer`

Depends on: none
