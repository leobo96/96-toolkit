# Modules

A module is a plugin, of one of three kinds, declared in its heading. A **role** module's interface is its agent (or agents): capability aliases that resolve into it name the agent, and its skills are the role's private implementation. A **library** module has no agent facade: its interface is the skill or port an alias names. An **enforced** module exposes nothing to call: hooks and lint rules act on their own. Each section lists what the module provides (its agents and skills; each one's own description says when to use it) and which modules it depends on. Aliases resolve in `registry.md`; this file only describes the composition.

## `copywriting` (role)

Copywriting skill catalogue: builder/reviewer split for personal-site copy and work notes. Domain skills consumed by copywriter agents in agentic-souls.

- agent `copywriter-builder`
- agent `copywriter-reviewer`
- skill `copy-building`
- skill `copy-reviewing`
- skill `copywriter-builder-agent-soul`
- skill `copywriter-reviewer-agent-soul`

Depends on: none

## `delivery` (library)
Delivery use cases: fix a bug, build a feature, refactor, ship work under one umbrella PR, refresh the UI, run a designer quality review, add content, and review an existing artifact on its own without a designing workflow. Each is a workflow that routes the request to the right role and ends in a verified change or a verdict.

- skill `use-case-add-content`
- skill `use-case-bugfix`
- skill `use-case-create-feature`
- skill `use-case-designer-quality-review`
- skill `use-case-refactor`
- skill `use-case-refresh-ui`
- skill `use-case-review-only`
- skill `use-case-umbrella-pr-ship`

Depends on: none

## `dev-ex` (library)

DevEx skills: improve agent capabilities, set context, change model mix, codebase health (monorepo, declutter), enforcement discovery.

- skill `add-skills-to-organization`
- skill `analytics-tracking-audit`
- skill `command-to-skill-alias`
- skill `cut-text`
- skill `find-enforcement-opportunities`
- skill `monorepo-health-check`
- skill `declutter-cleanup`
- skill `session-prompt-audit`
- skill `dev-servers`
- skill `feature-map`
- command `add-rule`
- command `add-skills-to-organization`
- command `find-enforcement-opportunities`
- command `session-prompt-audit`

Depends on: none

## `engineering` (role)

Engineering skills catalogue: product-engineering rules for backend (serverless, DDD/CQRS), frontend (React, routing, API layer, craft, Storybook), TypeScript and Zod conventions, security rules, coding principles, component extraction, coder spec-driven workflow, and eng reviewer audits.

- agent `eng-reviewer`
- agent `eng`
- skill `app-routing-rules`
- skill `auth`
- skill `coder-spec-driven`
- skill `coding-principles`
- skill `ddd-cqrs-backend`
- skill `email`
- skill `eng-agent-soul`
- skill `eng-reviewer-agent-soul`
- skill `extract-components`
- skill `frontend-api-layer`
- skill `frontend-craft-rules`
- skill `react-component-rules`
- skill `reviewer-convention-audit`
- skill `reviewer-frontend-load-speed`
- skill `security-rules`
- skill `serverless-backend`
- skill `storybook-rules`
- skill `typescript-rules`
- skill `zod-schema-rules`
- command `extract-components`

Depends on: none

## `guard` (enforced)

Session and tool hooks, workflow guards and Biome lint plugins. No skills, no agents, no registry entry: nothing calls it, it acts on tool calls, lint and test. Independent: it names no other module and no alias resolves into it.

Depends on: none (independent)

## `documentation` (role)

Documentation skills: docs governance — every doc produced is saved in docs/raw_sources/ as the source of truth, and the curate-wiki process reads from raw_sources to keep the wiki updated. Builder/reviewer split: the builder drafts docs from raw sources, the reviewer audits them against governance rules.

- agent `librarian-builder`
- agent `librarian-reviewer`
- skill `create-slides-artifact`
- skill `curate-wiki`
- skill `decision-artifact`
- skill `docs-governance`
- skill `handoff`
- skill `librarian-builder-agent-soul`
- skill `librarian-reviewer-agent-soul`
- skill `rebuild-wiki`
- skill `use-case-docs-consistency-audit`
- skill `use-case-write-docs`
- skill `use-case-write-support-articles`
- skill `wiki-guidelines`
- skill `write-team-messages`
- command `curate-wiki`

Depends on: none

## `integrations` (library)

Integrations slice: how the entry shell reaches outside systems. Each capability is a vendor-neutral contract (`<capability>-port`) with its adapters beside it (`<capability>-<host>`). Roles return outside_requests; only the entry shell calls these.

- skill `analytics-port`
- skill `analytics-posthog`
- skill `artifact-claude`
- skill `artifact-local`
- skill `artifact-opendesign`
- skill `artifact-port`
- skill `chat-slack`
- skill `error-monitor-port`
- skill `error-monitor-sentry`
- skill `feature-flags-launchdarkly`
- skill `library-docs-port`
- skill `support-inbox-intercom`
- skill `support-inbox-port`
- skill `tables-airtable`
- skill `tracker-linear`
- skill `tracker-port`
- skill `vocabulary-adapters`
- skill `vocabulary-port`

Depends on: none

## `platform` (role)

Platform and release skills: SST stage ops, cloud infrastructure management, ship PRs, promotion PRs, git flow release, back-port, retarget branch, persisted schema migration — platform/release manager for prod deployments.

- agent `platform`
- skill `git-flow-release`
- skill `merge-gate`
- skill `persisted-schema-migration`
- skill `platform-agent-soul`
- skill `pr-hygiene-gate`
- skill `preflight-checks`
- skill `satellite-app-linking`
- skill `sst-stage-ops`

Depends on: none

## `product` (library)

Product platform and product-feature skills: code review conventions, frontend load speed, coder spec-driven workflow, DDD/CQRS backend, serverless backend, frontend API layer, React components, routing, TypeScript/Zod, Storybook, security rules, coding principles, component extraction, scaffold, CI failure fixing, preflight checks, PR hygiene gate.

- skill `app-routing-rules`
- skill `auth`
- skill `coder-spec-driven`
- skill `coding-principles`
- skill `ddd-cqrs-backend`
- skill `email`
- skill `extract-components`
- skill `frontend-api-layer`
- skill `frontend-craft-rules`
- skill `react-component-rules`
- skill `reviewer-convention-audit`
- skill `reviewer-frontend-load-speed`
- skill `security-rules`
- skill `serverless-backend`
- skill `storybook-rules`
- skill `typescript-rules`
- skill `zod-schema-rules`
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

## `session` (library)

Session habits for working with the person: ask-user decisions, the main working loop, what is next, the progress bar, agent conduct rules and the owner's personal preferences. Includes the auq, main and whats-next commands.

- skill `agent-behavior-rules`
- skill `auq`
- skill `main`
- skill `preferences`
- skill `progress-bar`
- skill `whats-next`
- command `auq`
- command `main`
- command `whats-next`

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

Depends on: integrations (tracker, support-inbox, error-monitor, library-docs)

## `ui-design` (role)

UI design as a library: design-system rules, tokens, components and contracts, canvas specs, UI copy, motion, prototypes, user-journey flows, UX rules and the adversarial critique review for screens, flows and prototypes.

- agent `prototype-builder`
- agent `prototype-reviewer`
- agent `ui-design-builder`
- agent `ui-design-reviewer`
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
- skill `ui-design-builder-template`
- skill `ui-design-reviewer-template`
- skill `prototype-builder-agent-soul`
- skill `prototype-reviewer-agent-soul`
- skill `ui-copy-rules`
- skill `ui-critique-review`
- skill `ui-design`
- skill `ui-design-builder-agent-soul`
- skill `ui-design-reviewer-agent-soul`
- skill `prototype-before-plan`
- skill `ui-motion-rules`
- skill `ui-prototype-design`
- skill `user-journey-flow-design`
- skill `ux-rules`

Depends on: none

## `product-research` (role)

Product research skills catalogue: idea to PRD, PRD to tracker work, tracker issues, PRODUCT.md context, product email practices, PLG, site UI refresh and PRD review. The `ux-researcher` role is delegated to the `ux-researcher-agent-soul` skill in `souls`.

- agent `pm-reviewer`
- agent `ux-researcher`
- skill `create-tracker-issue`
- skill `email-practices`
- skill `init-product-context`
- skill `plan`
- skill `plg`
- skill `pm-reviewer-agent-soul`
- skill `reviewing`
- skill `site-ui-refresh`
- skill `use-case-idea-to-prd`
- skill `use-case-plan-my-cycle`
- skill `use-case-prd-to-tracker-work`
- skill `use-case-product-flow-coordination`
- skill `ux-researcher-agent-soul`
- command `create-tracker-issue`
- command `init-product`
- command `plan-my-cycle`

Depends on: none

## `visual` (role)

Visual design shared by every surface, as a library: visual foundations (hierarchy, spacing, surfaces, icons), color rules (OKLCH, contrast, dark mode), typography rules (type scale, leading, fonts), web design rules (surface modes, macrostructure, gates for landing/pricing/docs/blog/portfolio) and slide design rules (sequence, action titles, diagrams, pacing, facts-only lint for decks) and the parallel visual reviewer that is the shared visual critique base for every surface (modes Persuade/Read/Experience/Operate declared before scoring, detector taxonomy, seven-dimension critique); product review potentiates it with an Operate lens in product, and the DESIGN.md init skill that records a project's visual identity layer from its real code.

- agent `visual-design-builder`
- agent `visual-design-reviewer`
- skill `color-rules`
- skill `design-md-model`
- skill `foundations-rules`
- skill `slide-design-rules`
- skill `typography-rules`
- skill `visual-critique-review`
- skill `visual-design`
- skill `visual-design-builder-agent-soul`
- skill `visual-design-reviewer-agent-soul`
- skill `web-design-rules`

Depends on: none

## `qa` (role)

Quality assurance skills: independent verification before completion, test architecture and layers, test suite auditing, QA sign-off gate before shipping.

- agent `qa`
- skill `ci-failure-fixing`
- skill `debug-bug-fix-verification`
- skill `e2e-score-to-max`
- skill `journey-walk`
- skill `pre-launch-sweep`
- skill `qa-agent-soul`
- skill `sign-off`
- skill `test-architecture-rules`
- skill `test-suite-audit`

Depends on: none

## `management` (role)

Orchestration: sizing and routing a request, the composition root (alias table and modules map), issue assignment and role impersonation.

- agent `manager-entry`
- skill `assign-issue`
- skill `composition-root`
- skill `impersonate-role`
- skill `manager-entry-agent-soul`
- skill `routing`

Depends on: none

## `security` (role)

Security verification skills: pre-launch security sweep, independent security sign-off gate before shipping.

- agent `security`
- skill `security-agent-soul`
- skill `security-pre-launch-sweep`
- skill `security-sign-off`

Depends on: none

