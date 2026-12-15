# Modules

A module is a plugin, of one of three kinds, declared in its heading. A **role** module's interface is its agent (or agents): capability aliases that resolve into it name the agent, and its skills are the role's private implementation. A **library** module has no agent facade: its interface is the skill or port an alias names. An **enforced** module exposes nothing to call: hooks and lint rules act on their own. Each section lists what the module provides (its agents and skills; each one's own description says when to use it) and which modules it depends on. Aliases resolve in `registry.md`; this file only describes the composition.

## `leo-repo-administration` (library)

Admin skills for the plugin owner: user-invoked commands (hotfix, ship, promote, backport and more, each with disable-model-invocation: true) and the owner's personal working preferences.

- skill `leo-preferences`

Depends on: none

## `leo-repo-shared` (library)

Communication skills: write a handoff note for a human teammate, draft team-channel messages and transactional email copy, and build slide decks as Claude artifacts (audience, message and artifact mechanics; slide design itself is consumed through the `slide-design` dependency).

- skill `leo-create-slides-artifact`
- skill `leo-decision-artifact`
- skill `leo-handoff`
- skill `leo-write-team-messages`

Depends on: none

## `leo-repo-copywriting` (library)

Copywriting skill catalogue: builder/reviewer split for personal-site copy and work notes. Domain skills consumed by copywriter agents in leo-agentic-souls.

- skill `leo-copy-building`
- skill `leo-copy-reviewing`

Depends on: none

## `leo-repo-dev-ex` (role)

DevEx skills: improve agent capabilities, set context, change model mix, codebase health (monorepo, declutter), enforcement discovery.

- agent `leo-dev-ex-reviewer`
- agent `leo-dev-ex`
- skill `leo-repo-dev-ex-add-skills-to-organization`
- skill `leo-analytics-tracking-audit`
- skill `leo-command-to-skill-alias`
- skill `leo-cut-text`
- skill `leo-repo-dev-ex-find-enforcement-opportunities`
- skill `leo-monorepo-health-check`
- skill `leo-repo-declutter-cleanup`
- skill `leo-repo-dev-ex-session-prompt-audit`

Depends on: none

## `leo-repo-engineering` (library)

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

## `leo-repo-guard` (enforced)

Session and tool hooks, workflow guards and Biome lint plugins. No skills, no agents, no registry entry: nothing calls it, it acts on tool calls, lint and test. Independent: it names no other module and no alias resolves into it.

Depends on: none (independent)

## `leo-repo-library` (library)

Librarian skills: docs governance — every doc produced is saved in docs/raw_sources/ as the source of truth, and the curate-wiki process reads from raw_sources to keep the wiki updated. Builder/reviewer split: the builder drafts docs from raw sources, the reviewer audits them against governance rules.

- skill `leo-agentic-librarian-curate-wiki`
- skill `leo-docs-governance`

Depends on: none

## `leo-repo-platform` (library)

Platform and release skills: SST stage ops, cloud infrastructure management, ship PRs, promotion PRs, git flow release, back-port, retarget branch, persisted schema migration — platform/release manager for prod deployments.

- skill `leo-agentic-platform-backport`
- skill `leo-git-flow-release`
- skill `leo-agentic-platform-hotfix`
- skill `leo-merge-gate`
- skill `leo-persisted-schema-migration`
- skill `leo-pr-hygiene-gate`
- skill `leo-preflight-checks`
- skill `leo-agentic-platform-promote`
- skill `leo-agentic-platform-retarget-branch`
- skill `leo-satellite-app-linking`
- skill `leo-agentic-platform-ship`
- skill `leo-sst-stage-ops`

Depends on: none

## `leo-repo-prod-ops` (role)

Product operate & support skills: support articles, error tracker triage, Dependabot, inbox and PR-comment triage — codebase-wide audits and cleanups.

- skill `leo-nonprod-error-triage`
- skill `leo-prod-error-triage`
- skill `leo-repo-prod-ops-triage-dependabot`
- skill `leo-repo-prod-ops-triage-inbox`
- skill `leo-repo-prod-ops-triage-pr-comments`
- skill `leo-write-support-articles`

Depends on: none

## `leo-repo-product` (library)

Product flow coordination skill: the manager-owned flow across product roles — specs, reviews, canvas, prototype, code and review steps; each step is brief in, report + artifact out.

- skill `leo-product-flow-coordination`

Depends on: none

## `leo-repo-ui-design` (library)

UI design as a library: design-system rules, tokens, components and contracts, canvas specs, UI copy, motion, prototypes, user-journey flows, UX rules and the adversarial critique review for screens, flows and prototypes.

- skill `leo-repo-ui-design`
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

## `leo-repo-ux-research` (library)

UX research and product skills catalogue: idea to PRD, PRD to tracker work, tracker issues, PRODUCT.md context, product email practices, PLG, site UI refresh, PRD review, and the leo-ux-researcher persona.

- skill `leo-product-ux-research-create-tracker-issue`
- skill `leo-product-ux-research-email-practices`
- skill `leo-product-ux-research-idea-to-prd`
- skill `leo-product-ux-research-init-product-context`
- skill `leo-product-ux-research-plg`
- skill `leo-product-ux-research-prd-to-tracker-work`
- skill `leo-product-ux-research-reviewing`
- skill `leo-product-ux-research-site-ui-refresh`
- skill `leo-ux-researcher`

Depends on: none

## `leo-repo-visual` (library)

Visual design shared by every surface, as a library: visual foundations (hierarchy, spacing, surfaces, icons), color rules (OKLCH, contrast, dark mode), typography rules (type scale, leading, fonts), web design rules (surface modes, macrostructure, gates for landing/pricing/docs/blog/portfolio) and slide design rules (sequence, action titles, diagrams, pacing, facts-only lint for decks) and the parallel visual reviewer that is the shared visual critique base for every surface (modes Persuade/Read/Experience/Operate declared before scoring, detector taxonomy, seven-dimension critique); product review potentiates it with an Operate lens in leo-product, and the DESIGN.md init skill that records a project's visual identity layer from its real code.

- skill `leo-foundations-rules`
- skill `leo-color-rules`
- skill `leo-typography-rules`
- skill `leo-web-design-rules`
- skill `leo-slide-design-rules`
- skill `leo-visual-critique-review`
- skill `leo-repo-visual-init-design-context`

Depends on: none

## `leo-repo-qa` (library)

Quality assurance skills: independent verification before completion, test architecture and layers, test suite auditing, QA sign-off gate before shipping.

- skill `leo-ci-failure-fixing`
- skill `leo-debug-bug-fix-verification`
- skill `leo-journey-walk`
- skill `leo-pre-launch-sweep`
- skill `leo-sign-off`
- skill `leo-test-architecture-rules`
- skill `leo-test-suite-audit`

Depends on: none

## `leo-agentic-manager-entry` (role)

Entry shell and tech lead: holds the session tools and permissions, sizes and routes the person's request, is the only outside-system caller, and coordinates code review and QA sign-off. Hosts adapter skills for outside systems; links to leo-repo-ports for port contracts and leo-repo-use-cases for use cases. The composition root (alias table and modules map) lives here.

- agent `leo-manager-entry`
- skill `leo-manager-entry`
- skill `leo-adapters-airtable`
- skill `leo-adapters-intercom`
- skill `leo-adapters-launchdarkly`
- skill `leo-adapters-linear`
- skill `leo-adapters-sentry`
- skill `leo-adapters-slack`
- skill `leo-adapters-vocabulary`

Depends on: leo-repo-ports (port contracts for tracker, support-inbox, error-monitor, library-docs, vocabulary, analytics), leo-repo-use-cases (use-case request routing), leo-repo-adapters (real adapters for outside systems)

## `leo-repo-ports` (library)

Port contracts for outside systems: tracker, support-inbox, error-monitor, library-docs, vocabulary and analytics. Defines vendor-neutral operations; the entry shell resolves each port through an adapter skill.

- skill `leo-port-error-monitor`
- skill `leo-port-library-docs`
- skill `leo-port-support-inbox`
- skill `leo-port-tracker`
- skill `leo-port-vocabulary`
- skill `leo-port-analytics`

Depends on: domain modules via alias resolution (registry.md)

Used by: leo-manager-entry (entry shell calls its port contracts through adapter skills)

## `leo-repo-use-cases` (library)

Request-type use cases for the entry shell: add content, bugfix, create feature, docs consistency audit, refresh UI, refactor, umbrella PR ship, write docs, designer quality review. Routes each request type to the right domain role.

- skill `leo-use-case-add-content`
- skill `leo-use-case-bugfix`
- skill `leo-use-case-create-feature`
- skill `leo-use-case-designer-quality-review`
- skill `leo-use-case-docs-consistency-audit`
- skill `leo-use-case-refactor`
- skill `leo-use-case-refresh-ui`
- skill `leo-use-case-umbrella-pr-ship`
- skill `leo-use-case-write-docs`

Depends on: leo-repo-ports (ports for tracker, support-inbox, error-monitor, library-docs), leo-repo-product (flow coordination), leo-repo-engineering (eng), leo-repo-ux-research (ux research)

Used by: leo-manager-entry (entry shell routes request types through use cases)


## `leo-repo-adapters-vocabulary` (library)

Adapter vocabulary for outside systems: adapter-specific concept keys (Linear project key, Sentry org slug, Intercom workspace id) that the repo binds to tools or values once, so each adapter skill works in any repo. Linked to leo-repo-adapters; leo-manager-entry remains the only caller of outside ports.

- skill `leo-repo-adapters-vocabulary`

Depends on: none

## `leo-repo-security` (library)

Security verification skills: pre-launch security sweep, independent security sign-off gate before shipping.

- skill `leo-security-pre-launch-sweep`
- skill `leo-security-sign-off`

Depends on: none

## `leo-repo-adapters` (library)

Real adapter skills for outside systems: one adapter per product (Linear, Intercom, Sentry, LaunchDarkly, Slack, Airtable). Linked to leo-manager-entry; leo-manager-entry is the only caller.

- skill `leo-repo-adapters-airtable`
- skill `leo-repo-adapters-intercom`
- skill `leo-repo-adapters-launchdarkly`
- skill `leo-repo-adapters-linear`
- skill `leo-repo-adapters-sentry`
- skill `leo-repo-adapters-slack`

Depends on: none

## `leo-repo-shared` (library)

Shared rules and conventions that apply to every plugin: engineer roles, dev servers, feature map, what's next.

- skill `leo-dev-servers`
- skill `leo-shared-engineer-roles`
- skill `leo-feature-map`
- skill `leo-whats-next`

Depends on: none

## `leo-repo-management` (library)

Management skills: issue assignment, role impersonation, routing, agent behavior rules.

- skill `leo-assign-issue`
- skill `leo-agent-behavior-rules`
- skill `leo-impersonate-role`
- skill `leo-routing`

Depends on: none

## `leo-souls` (role)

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
