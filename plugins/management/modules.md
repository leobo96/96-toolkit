# Modules

A module is a plugin, of one of three kinds, declared in its heading. A **role** module's interface is its agent (or agents): capability aliases that resolve into it name the agent, and its skills are the role's private implementation. A **library** module has no agent facade: its interface is the skill or port an alias names. An **enforced** module exposes nothing to call: hooks and lint rules act on their own. Each section lists what the module provides (its agents and skills; each one's own description says when to use it) and which modules it depends on. Aliases resolve in `registry.md`; this file only describes the composition.

## `admin` (role)

Every command a person can type. Each runs one use-case workflow of another plugin.

- command `wizard`
- command `scaffold-exercises`
- command `resume-e2e-audit`
- command `declutter-cleanup`
- command `dev-servers`
- command `feature-map`
- command `monorepo-health-check`
- command `add-rule`
- command `auq`
- command `audit-prompts`
- command `backport`
- command `create-tracker-issue`
- command `create-web-page`
- command `curate-wiki`
- command `extract-components`
- command `find-enforcement-opportunities`
- command `init-design`
- command `init-product`
- command `write-plan`
- command `plan-my-cycle`
- command `product-discovery`
- command `promote`
- command `redesign-brief`
- command `refresh-web-page`
- command `retarget-branch`
- command `ship`
- command `triage-dependabot`
- command `triage-inbox`
- command `triage-pr-comments`
- command `triage-sentry-nonprod`
- command `triage-sentry-prod`
- command `create-slides-artifact`
- command `decision-artifact`
- command `handoff`
- command `refresh-site-ui`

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

- workflow `use-case-add-content`
- workflow `use-case-bugfix`
- workflow `use-case-create-feature`
- workflow `use-case-run-designer-quality-review`
- workflow `use-case-refactor`
- workflow `use-case-refresh-ui`
- workflow `use-case-review-only`
- workflow `use-case-run-umbrella-pr-ship`

Depends on: none

## `dev-ex` (library)

DevEx skills: improve agent capabilities, set context, change model mix, codebase health (monorepo, declutter), enforcement discovery.

- skill `wizard-script-writing`
- skill `exercise-scaffolding`
- skill `repo-decluttering`
- skill `dev-server-starting`
- skill `feature-mapping`
- skill `monorepo-health-checking`
- workflow `use-case-wizard`
- workflow `use-case-scaffold-exercises`
- workflow `use-case-declutter-cleanup`
- workflow `use-case-dev-servers`
- workflow `use-case-feature-map`
- workflow `use-case-monorepo-health-check`
- workflow `use-case-add-skills`
- workflow `use-case-find-enforcement-opportunities`
- workflow `use-case-audit-prompts`
- skill `skills-naming-rules`
- skill `skills-organization-adding`
- skill `analytics-tracking-auditing`
- skill `command-skill-aliasing`
- skill `text-cutting`
- skill `enforcement-opportunities-finding`
- workflow `use-case-monorepo-health-check`
- workflow `use-case-declutter-cleanup`
- skill `prompt-auditing`
- skill `verification-before-completing`
- workflow `use-case-dev-servers`
- workflow `use-case-feature-map`

Depends on: none

## `engineering` (role)

Engineering skills catalogue: product-engineering rules for backend (serverless, DDD/CQRS), frontend (React, routing-doing, API layer, craft, Storybook), TypeScript and Zod conventions, security rules, coding principles, component extraction, coder spec-driven workflow, and eng reviewer audits.

- agent `eng-reviewer`
- agent `eng`
- skill `app-routing-rules`
- skill `auth-rules`
- skill `spec-driven-coding`
- skill `principles-coding`
- skill `ddd-cqrs-rules`
- skill `email-rules`
- skill `eng-agent-soul`
- skill `eng-reviewer-agent-soul`
- workflow `use-case-extract-components`
- skill `component-extracting`
- skill `frontend-api-rules`
- skill `frontend-craft-rules`
- skill `react-component-rules`
- skill `convention-auditing`
- skill `load-speed-reviewing`
- skill `security-rules`
- skill `serverless-rules`
- skill `storybook-rules`
- skill `typescript-rules`
- skill `zod-schema-rules`

Depends on: none

## `guard` (enforced)

Session and tool hooks, workflow guards and Biome lint plugins. No skills, no agents, no registry entry: nothing calls it, it acts on tool calls, lint and test. Independent: it names no other module and no alias resolves into it.

Depends on: none (independent)

## `documentation` (role)

Documentation skills: docs governance — every doc produced is saved in docs/raw_sources/ as the source of truth, and the use-case-curate-wiki process reads from raw_sources to keep the wiki updated. Builder/reviewer split: the builder drafts docs from raw sources, the reviewer audits them against governance rules.

- agent `librarian-builder`
- agent `librarian-reviewer`
- workflow `use-case-create-slides-artifact`
- workflow `use-case-decision-artifact`
- workflow `use-case-handoff`
- skill `slide-artifact-creating`
- workflow `use-case-curate-wiki`
- skill `wiki-curating`
- skill `decision-artifact-creating`
- skill `docs-rules`
- skill `handoff-giving`
- skill `librarian-builder-agent-soul`
- skill `librarian-reviewer-agent-soul`
- workflow `use-case-write-docs`
- workflow `use-case-write-support-articles`
- skill `support-article-writing`
- skill `wiki-rules`
- skill `team-message-writing`

Depends on: none

## `integrations` (library)

Integrations slice: how the entry shell reaches outside systems. Each capability is a vendor-neutral contract (`<capability>-port`) with its adapters beside it (`<capability>-<host>`). Roles return outside_requests; only the entry shell calls these.

- skill `analytics-port`
- skill `posthog-analytics`
- skill `artifact-claude-generating`
- skill `artifact-local-serving`
- skill `opendesign-artifact`
- skill `artifact-port`
- skill `slack-chatting`
- skill `error-monitor-port`
- skill `sentry-monitoring`
- skill `launchdarkly-flags`
- skill `library-docs-port`
- skill `intercom-support`
- skill `support-inbox-port`
- skill `airtable-tables`
- skill `linear-tracker`
- skill `tracker-port`
- skill `adapters-vocabulary`
- skill `vocabulary-port`

Depends on: none

## `platform` (role)

Platform and release skills: SST stage ops, cloud infrastructure management, ship PRs, promotion PRs, git flow release, back-port, retarget branch, persisted schema migration — platform/release manager for prod deployments.

- workflow `use-case-migrate-stored-shape`
- workflow `use-case-link-satellite-app`
- agent `platform`
- skill `releases-releasing`
- skill `merge-gating`
- skill `migration-schema-persisting`
- skill `platform-agent-soul`
- skill `pr-hygiene-gating`
- workflow `use-case-checks-preflight`
- skill `preflight-checking`
- skill `satellite-app-linking`
- skill `sst-stage-operating`

Depends on: none

## `product` (library)

Product platform and product-feature skills: code review conventions, frontend load speed, coder spec-driven workflow, DDD/CQRS backend, serverless backend, frontend API layer, React components, routing-doing, TypeScript/Zod, Storybook, security rules, coding principles, component extraction, scaffold, CI failure fixing, preflight checks, PR hygiene gate.

- skill `app-routing-rules`
- skill `auth-rules`
- skill `spec-driven-coding`
- skill `principles-coding`
- skill `ddd-cqrs-rules`
- skill `email-rules`
- workflow `use-case-extract-components`
- skill `component-extracting`
- skill `frontend-api-rules`
- skill `frontend-craft-rules`
- skill `react-component-rules`
- skill `convention-auditing`
- skill `load-speed-reviewing`
- skill `security-rules`
- skill `serverless-rules`
- skill `storybook-rules`
- skill `typescript-rules`
- skill `zod-schema-rules`
- workflow `use-case-ci-failure-fixing`
- workflow `use-case-checks-preflight`
- skill `preflight-checking`
- skill `pr-hygiene-gating`
- skill `satellite-app-linking`

Depends on: none

## `release` (library)

Release commands for the plugin owner: ship, promote, backport, hotfix and retarget a branch. User-invoked only (disable-model-invocation: true); each aliases the platform skill that holds the rules.


Depends on: none

## `session` (library)

Session habits for working with the person: ask-user decisions, the main working loop, the progress bar, agent conduct rules and the owner's personal preferences-reading.

- workflow `use-case-auq`
- skill `agent-behavior-rules`
- skill `question-asking`
- skill `preferences-reading`
- skill `progress-showing`

Depends on: none

## `triage` (library)

Triage slice: the unresolved prod and non-prod error-monitoring issues, Dependabot PRs, PR review comments and the combined inbox, each ending in a verdict or a tracker issue. Includes the user-invoked triage commands.

- workflow `use-case-triage-sentry-nonprod`
- workflow `use-case-run-prod-error-resolution`
- workflow `use-case-triage-sentry-prod`
- skill `error-triaging`
- workflow `use-case-triage-dependabot`
- skill `dependabot-triaging`
- workflow `use-case-triage-inbox`
- skill `inbox-triaging`
- workflow `use-case-triage-pr-comments`
- skill `pr-comment-triaging`

Depends on: integrations (tracker, support-inbox, error-monitor, library-docs)

## `ui-design` (role)

UI design as a library: design-system rules, tokens, components and contracts, canvas specs, UI copy, motion, prototypes, user-journey flows, UX rules and the adversarial critique review for screens, flows and prototypes.

- workflow `use-case-plan-from-prototype`
- workflow `use-case-run-design-flow`
- workflow `use-case-build-component-library`
- agent `prototype-builder`
- agent `prototype-reviewer`
- agent `mockup-builder`
- agent `mockup-reviewer`
- skill `canvas-spec-writing`
- skill `agents-md-designing`
- skill `current-ux-auditing`
- skill `checks-components-designing`
- skill `components-designing`
- skill `contracts-designing`
- skill `decision-map-deciding`
- skill `harness-designing`
- skill `design-system-rules`
- skill `templates-designing`
- skill `tokens-designing`
- skill `triage-designing`
- skill `ui-template-building`
- skill `prototype-builder-agent-soul`
- skill `prototype-reviewer-agent-soul`
- skill `ui-copy-rules`
- skill `ui-critiquing`
- skill `ui-design-rules`
- skill `mockup-builder-agent-soul`
- skill `mockup-reviewer-agent-soul`
- skill `prototype-planning`
- skill `ui-motion-rules`
- skill `prototype-designing`
- skill `journey-flow-designing`
- skill `ux-rules`

Depends on: none

## `product-research` (role)

Product research skills catalogue: idea to PRD, PRD to tracker work, tracker issues, PRODUCT.md context, product email practices, PLG and PRD review. The `ux-researcher` role is delegated to the `ux-researcher-agent-soul` skill in `souls`.

- agent `pm-reviewer`
- agent `ux-researcher`
- workflow `use-case-write-plan`
- workflow `use-case-create-tracker-issue`
- skill `issue-tracker-creating`
- skill `practices-emailing`
- skill `feature-evidence-gathering`
- workflow `use-case-init-product`
- skill `product-context-initializing`
- skill `plan-braining`
- skill `plg-generating`
- skill `pm-reviewer-agent-soul`
- skill `prd-reviewing`
- workflow `use-case-run-idea-to-prd`
- workflow `use-case-plan-my-cycle`
- workflow `use-case-prd-to-tracker-work`
- skill `prd-work-planning`
- workflow `use-case-product-discovery`
- skill `product-discovering`
- workflow `use-case-product-flow-coordination`
- workflow `use-case-redesign-brief`
- skill `redesign-briefing`
- skill `ux-researcher-agent-soul`

Depends on: none

## `visual` (role)

Visual design shared by every surface, as a library: visual foundations (hierarchy, spacing, surfaces, icons), color rules (OKLCH, contrast, dark mode), typography rules (type scale, leading, fonts), web design rules (surface modes, macrostructure, gates for landing/pricing/docs/blog/portfolio) and slide design rules (sequence, action titles, diagrams, pacing, facts-only lint for decks) and the parallel visual reviewer that is the shared visual critique base for every surface (modes Persuade/Read/Experience/Operate declared before scoring, detector taxonomy, seven-dimension critique); product review potentiates it with an Operate lens in product, and the DESIGN.md init skill that records a project's visual identity layer from its real code.

- agent `visual-design-builder`
- agent `visual-design-reviewer`
- workflow `use-case-refresh-site-ui`
- skill `site-ui-refreshing`
- skill `color-rules`
- skill `model-designing`
- skill `foundations-rules`
- skill `slide-design-rules`
- skill `typography-rules`
- skill `visual-critiquing`
- skill `visual-designing`
- skill `visual-design-builder-agent-soul`
- skill `visual-design-reviewer-agent-soul`
- workflow `use-case-init-design`
- skill `design-system-initializing`
- skill `web-design-rules`
- workflow `use-case-create-web-page`
- skill `web-page-building`
- workflow `use-case-refresh-web-page`

Depends on: none

## `qa` (role)

Quality assurance skills: independent verification before completion, test architecture and layers, test suite auditing, QA sign-off gate before shipping.

- workflow `use-case-resume-e2e-audit`
- workflow `use-case-resume-e2e-audit`
- agent `qa`
- workflow `use-case-ci-failure-fixing`
- skill `verification-bug-fixing`
- workflow `use-case-e2e-score-to-max`
- skill `e2e-score-raising`
- skill `journey-walking`
- skill `ui-done-rules`
- workflow `use-case-pre-launch-sweep`
- skill `qa-agent-soul`
- skill `sign-off-giving`
- skill `test-architecture-rules`
- skill `test-suite-auditing`

Depends on: none

## `management` (role)

Orchestration: sizing and routing-doing a request, the composition root (alias table and modules map), issue assignment and role impersonation.

- agent `manager-entry`
- skill `issue-assigning`
- skill `roots-composing`
- skill `role-impersonating`
- skill `manager-entry-agent-soul`
- skill `routing-doing`

Depends on: none

## `security` (role)

Security verification skills: pre-launch security sweep, independent security sign-off gate before shipping.

- agent `security`
- skill `security-agent-soul`
- workflow `use-case-security-pre-launch-sweep`
- skill `sign-off-securing`

Depends on: none

