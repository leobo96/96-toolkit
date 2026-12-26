# Skills and agents

Agents (preloaded skills per agent are in each plugin's `agents/` folder): `manager-entry` (org-wide Tech Lead / EM orchestrator); `ux-researcher`, `pm-reviewer`, `ui-designer`, `ui-designer-reviewer`, `eng`, `eng-reviewer`; `platform` (release manager / DevOps); `dev-ex` and `dev-ex-reviewer`.

## Skill → plugin → layer mapping

| Skill | Plugin | Layer | Role |
|---|---|---|---|
| `use-case-migrate-stored-shape` | platform | application | platform |
| `use-case-link-satellite-app` | platform | application | platform |
| `use-case-plan-from-prototype` | ui-design | application | ui-design |
| `use-case-run-design-flow` | ui-design | application | ui-design |
| `use-case-build-component-library` | ui-design | application | ui-design |
| `wizard-script-writing` | dev-ex | domain | dev-ex |
| `exercise-scaffolding` | dev-ex | domain | dev-ex |
| `repo-decluttering` | dev-ex | domain | dev-ex |
| `dev-server-starting` | dev-ex | domain | dev-ex |
| `feature-mapping` | dev-ex | domain | dev-ex |
| `monorepo-health-checking` | dev-ex | domain | dev-ex |
| `use-case-wizard` | dev-ex | application | dev-ex |
| `use-case-scaffold-exercises` | dev-ex | application | dev-ex |
| `use-case-declutter-cleanup` | dev-ex | application | dev-ex |
| `use-case-dev-servers` | dev-ex | application | dev-ex |
| `use-case-feature-map` | dev-ex | application | dev-ex |
| `use-case-monorepo-health-check` | dev-ex | application | dev-ex |
| `use-case-resume-e2e-audit` | qa | application | qa |
| `wiki-curating` | documentation | domain | librarian |
| `support-article-writing` | documentation | domain | Product Ops |
| `component-extracting` | engineering | domain | eng |
| `preflight-checking` | platform | domain | platform |
| `product-context-initializing` | product-research | domain | ux-researcher |
| `design-system-initializing` | visual | domain | visual |
| `prd-work-planning` | product-research | domain | ux-researcher |
| `product-discovering` | product-research | domain | ux-researcher |
| `redesign-briefing` | product-research | domain | ux-researcher |
| `e2e-score-raising` | qa | domain | qa |
| `inbox-triaging` | triage | domain | platform |
| `dependabot-triaging` | triage | domain | platform |
| `pr-comment-triaging` | triage | domain | platform |
| `error-triaging` | triage | domain | platform |
| `web-page-building` | visual | domain | visual |
| `site-ui-refreshing` | visual | domain | visual |
| `use-case-idea-to-prd` | product-research | domain | ux-researcher |
| `init-product-context` | product-research | domain | ux-researcher |
| `use-case-prd-to-tracker-work` | product-research | application | ux-researcher |
| `use-case-product-discovery` | product-research | application | ux-researcher |
| `feature-evidence-gathering` | product-research | domain | ux-researcher |
| `use-case-redesign-brief` | product-research | application | ux-researcher |
| `current-ux-auditing` | ui-design | domain | ui-designer |
| `issue-tracker-creating` | product-research | domain | ux-researcher |
| `prd-reviewing` | product-research | domain | ux-researcher |
| `practices-emailing` | product-research | domain | ui-designer |
| `adapt-skills-library` | dev-ex | domain | dev-ex |
| `cycle-planning` | product-research | domain | ux-researcher |
| `decisions-consolidating` | session | domain | session |
| `plg-generating` | product-research | domain | ux-researcher |
| `use-case-refresh-site-ui` | visual | domain | ux-researcher |
| `canvas-spec-writing` | ui-design | domain | ui-designer |
| `ui-motion-rules` | ui-design | domain | ui-designer |
| `prototype-designing` | ui-design | domain | ui-designer |
| `prototype-planning` | ui-design | application | ui-designer |
| `foundations-rules` | visual | domain | library (visual foundations) |
| `color-rules` | visual | domain | library (visual foundations) |
| `typography-rules` | visual | domain | library (visual foundations) |
| `web-design-rules` | visual | domain | library (web design) |
| `use-case-create-web-page` | visual | domain | library (web design) |
| `use-case-refresh-web-page` | visual | domain | library (web design) |
| `slide-design-rules` | visual | domain | library (slide design) |
| `visual-critiquing` | visual | domain | library (visual review) |
| `journey-flow-designing` | ui-design | domain | ui-designer |
| `ui-design-rules` | ui-design | domain | ui-designer |
| `ux-rules` | ui-design | domain | ui-designer |
|| `ui-critiquing` | ui-design | domain | ui-designer-reviewer ||
|| `spec-driven-coding` | engineering | domain | eng ||
|| `ddd-cqrs-rules` | engineering | domain | eng ||
|| `auth-rules` | engineering | domain | eng ||
|| `email-rules` | engineering | domain | eng ||
|| `serverless-rules` | engineering | domain | eng ||
| `frontend-api-rules` | engineering | domain | eng |
| `react-component-rules` | engineering | domain | eng |
| `frontend-craft-rules` | engineering | domain | eng |
| `app-routing-rules` | engineering | domain | eng |
| `typescript-rules` | engineering | domain | eng |
| `zod-schema-rules` | engineering | domain | eng |
| `principles-coding` | engineering | domain | eng |
| `frontend-engineering` | engineering | domain | eng |
| `command-skill-aliasing` | dev-ex | domain | DevEx |
| `text-cutting` | dev-ex | domain | DevEx |
| `resume-e2e-audit` | dev-ex | domain | DevEx |
| `code-review-receiving` | dev-ex | domain | DevEx |
| `git-worktrees-using` | dev-ex | domain | DevEx |
| `verification-before-completing` | dev-ex | domain | DevEx |
| `skills-writing` | dev-ex | domain | DevEx |
| `scaffold-exercises` | dev-ex | domain | DevEx |
| `questionnaire-sending` | dev-ex | domain | DevEx |
| `wizard` | dev-ex | domain | DevEx |
| `use-case-extract-components` | engineering | domain | eng |
| `satellite-app-linking` | platform | domain | eng |
| `ci-failure-fixing` | qa | domain | eng |
| `use-case-checks-preflight` | platform | domain | eng |
| `pr-hygiene-gating` | platform | domain | eng |
| `convention-auditing` | engineering | domain | eng-reviewer |
| `load-speed-reviewing` | engineering | domain | eng-reviewer |
| `verification-bug-fixing` | qa | domain | QA |
| `test-architecture-rules` | qa | domain | QA |
| `test-suite-auditing` | qa | domain | QA |
| `use-case-e2e-score-to-max` | qa | domain | QA |
| `sign-off-giving` | qa | domain | QA |
| `sweep-pre-launch` | qa | domain | QA |
| `ui-done-rules` | qa | domain | QA |
|| `journey-walking` | qa | domain | QA ||
|| `accessibility-engineering` | qa | domain | QA ||
|| `browser-devtools-testing` | qa | domain | QA ||
| `security-rules` | engineering | domain | eng |
| `security-pre-launch-sweep` | security | domain | Security |
| `sign-off-securing` | security | domain | Security |
|| `analytics-tracking-auditing` | dev-ex | domain | DevEx ||
|| `code-simplifying` | dev-ex | domain | DevEx ||
|| `constraint-driven-developing` | dev-ex | domain | DevEx ||
|| `source-driven-developing` | dev-ex | domain | DevEx ||
| `use-case-triage-sentry-nonprod` | triage | application | Product Ops |
| `use-case-triage-sentry-prod` | triage | application | Product Ops |
| `use-case-prod-error-resolution` | triage | application | Product Ops |
| `use-case-triage-dependabot` | triage | application | Product Ops |
| `use-case-triage-inbox` | triage | application | Product Ops |
| `use-case-plan-my-cycle` | product-research | application | Product Ops |
| `use-case-triage-pr-comments` | triage | application | Product Ops |
| `use-case-write-support-articles` | documentation | application | Product Ops |
| `use-case-ship` | release | domain | platform |
| `preferences-reading` | session | infra | Personal |
| `use-case-auq` | session | application | Use cases |
| `use-case-audit-prompts` | dev-ex | application | Use cases |
| `use-case-create-tracker-issue` | product-research | application | Use cases |
| `use-case-find-enforcement-opportunities` | dev-ex | application | Use cases |
| `use-case-write-plan` | product-research | application | Use cases |
| `use-case-add-skills` | dev-ex | application | Use cases |
| `skills-naming-rules` | dev-ex | domain | Skills |
| `use-case-create-slides-artifact` | documentation | domain | Communication |
| `use-case-decision-artifact` | documentation | domain | Communication |
| `use-case-handoff` | documentation | domain | Communication |
| `handoff-giving` | documentation | domain | Communication |
| `team-message-writing` | documentation | domain | Communication |
| `slide-artifact-creating` | documentation | domain | Communication |
| `decision-artifact-creating` | documentation | domain | Communication |
| `tracker-port` | integrations | domain | Adapters |
| `artifact-port` | integrations | domain | Adapters |
| `support-inbox-port` | integrations | domain | Adapters |
| `error-monitor-port` | integrations | domain | Adapters |
| `library-docs-port` | integrations | domain | Adapters |
| `airtable-tables` | integrations | infra | Adapters |
| `intercom-support` | integrations | infra | Adapters |
| `launchdarkly-flags` | integrations | infra | Adapters |
| `linear-tracker` | integrations | infra | Adapters |
| `sentry-monitoring` | integrations | infra | Adapters |
| `slack-chatting` | integrations | infra | Adapters |
| `posthog-analytics` | integrations | infra | Adapters |
| `adapters-vocabulary` | integrations | infra | Registry |
||| `agent-behavior-rules` | session | domain | Soft skills ||
||| `context-engineering` | session | domain | Soft skills ||
|| `routing-doing` | management | domain | Soft skills ||
|| `dev-servers` | dev-ex | domain | Soft skills ||
|| `role-impersonating` | management | domain | Soft skills ||
|| `rebuild-wiki` | documentation | domain | Librarian (wiki rebuild) ||
|| `wiki-rules` | documentation | domain | Librarian (wiki guidelines) ||
|| `merge-gating` | platform | domain | platform ||
|| `analytics-port` | integrations | domain | Registry ||
| `vocabulary-port` | integrations | domain | Registry |
| `use-case-refresh-ui` | delivery | application | Tech Lead / EM |
| `use-case-bugfix` | delivery | application | Tech Lead / EM |
| `use-case-create-feature` | delivery | application | Tech Lead / EM |
| `use-case-refactor` | delivery | application | Tech Lead / EM |
| `use-case-write-docs` | documentation | application | Tech Lead / EM |
| `use-case-add-content` | delivery | application | Tech Lead / EM |
| `use-case-docs-consistency-audit` | documentation | application | Tech Lead / EM |
| `use-case-umbrella-pr-ship` | delivery | application | Tech Lead / EM |
| `use-case-designer-quality-review` | delivery | application | Tech Lead / EM |
| `use-case-review-only` | delivery | application | Tech Lead / EM |
| `issue-assigning` | management | domain | Tech Lead / EM |
| `docs-rules` | documentation | domain | Librarian (docs governance) |
| `copy-building` | copywriting | domain | Personal copy |
| `copy-reviewing` | copywriting | domain | Personal copy |
| `browser-port` | integrations | infra | Adapters |
| `chrome-browsing-claude` | integrations | infra | Adapters |
| `os-neo-browser` | integrations | infra | Adapters |
| `design-repository-port` | integrations | infra | Adapters |
| `refero-design-repo` | integrations | infra | Adapters |
| `mobbin-design-repo` | integrations | infra | Adapters |
| `artifact-claude-generating` | integrations | infra | Adapters |
| `artifact-local-serving` | integrations | infra | Adapters |
| `opendesign-artifact` | integrations | infra | Adapters |
| `ui-design-reviewer-template` | ui-design | infra | Souls |
| `ui-template-building` | ui-design | infra | Souls |
| `mockup-builder-agent-soul` | ui-design | infra | Souls |
| `mockup-reviewer-agent-soul` | ui-design | infra | Souls |
| `ux-researcher-agent-soul` | product-research | infra | Souls |
| `agents-md-designing` | ui-design | domain | Designer |
| `checks-components-designing` | ui-design | domain | Designer |
| `components-designing` | ui-design | domain | Designer |
| `contracts-designing` | ui-design | domain | Designer |
| `decision-map-deciding` | ui-design | domain | Designer |
| `harness-designing` | ui-design | domain | Designer |
| `design-system-rules` | ui-design | domain | Designer |
| `templates-designing` | ui-design | domain | Designer |
| `tokens-designing` | ui-design | domain | Designer |
| `triage-designing` | ui-design | domain | Designer |
| `ui-copy-rules` | ui-design | domain | Designer |
| `ui-critiquing` | ui-design | domain | Designer |
| `visual-designing` | visual | domain | visual-designer-builder / visual-designer-reviewer |
| `use-case-init-design` | visual | domain | visual-designer-builder / visual-designer-reviewer |
| `diagram-designing` | visual | domain | visual-designer-builder |
| `model-designing` | visual | domain | library (DESIGN.md model and compliance gate) |
| `eng-agent-soul` | engineering | infra | eng |
| `eng-reviewer-agent-soul` | engineering | infra | eng-reviewer |
| `pm-reviewer-agent-soul` | product-research | infra | pm-reviewer |
| `prototype-builder-agent-soul` | ui-design | infra | ui-designer |
| `prototype-reviewer-agent-soul` | ui-design | infra | ui-designer |
| `qa-agent-soul` | qa | infra | QA |
| `security-agent-soul` | security | infra | Security |
| `visual-design-builder-agent-soul` | visual | infra | visual-designer-builder |
| `visual-design-reviewer-agent-soul` | visual | infra | visual-designer-reviewer |
| `copywriter-builder-agent-soul` | copywriting | infra | Personal copy |
| `copywriter-reviewer-agent-soul` | copywriting | infra | Personal copy |
| `librarian-builder-agent-soul` | documentation | infra | Librarian |
| `librarian-reviewer-agent-soul` | documentation | infra | Librarian |
| `platform-agent-soul` | platform | infra | platform |
| `product-researcher-agent-soul` | product-research | infra | product-researcher |
| `component-library-agent-soul` | ui-design | infra | component-library |
| `design-flow-agent-soul` | ui-design | infra | design-flow |
| `visual-direction-agent-soul` | visual | infra | visual-direction |

## Use-case skills in application

All use-case skills are named `use-case-*` and live in `plugins/application/skills/`:

| Skill | What it does | Workflow |
|---|---|---|
| `use-case-add-content` | Add a page/post/note to the site | `workflows/add-content.yml` |
| `use-case-bugfix` | Reproduce, root-cause, fix, verify a bug | `workflows/bugfix.yml` |
| `use-case-create-feature` | Spec, design, implement, review, ship a feature | `workflows/create-feature.yml` |
| `use-case-triage-sentry-prod` | Triage unresolved PROD errors | `workflows/prod-error-triage.yml` |
| `use-case-triage-sentry-nonprod` | Triage unresolved NON-PROD errors | `workflows/nonprod-error-triage.yml` |
| `use-case-prod-error-resolution` | Fix triaged errors (umbrella PR) | — |
| `use-case-triage-inbox` | Triage CI, errors, support, Linear inboxes | `workflows/triage-inbox.yml` |
| `use-case-plan-my-cycle` | List my Todo and In Progress issues of the current cycle across teams, propose a plan, stop for approval | — |
| `use-case-triage-pr-comments` | Triage comments on PRs and tracker issues | `workflows/triage-pr-comments.yml` |
| `use-case-triage-dependabot` | Triage open Dependabot PRs | `workflows/triage-dependabot.yml` |
| `use-case-write-support-articles` | Write support-center articles from inbox themes | `workflows/write-support-articles.yml` |
| `use-case-write-docs` | Write documentation for a change or feature | `workflows/write-docs.yml` |
| `use-case-refactor` | Restructure code without adding capability | `workflows/refactor.yml` |
| `use-case-refresh-ui` | UI refresh / visual polish of a surface | `workflows/refresh-ui.yml` |
| `use-case-review-only` | Review an existing artifact without a designing workflow | `workflows/review-only.yml` |
| `use-case-designer-quality-review` | Review design quality before implementation | — |

## Workflow skills (no separate skill, invoked via workflow)

| Skill | Plugin | Layer | Role |
|---|---|---|---|
| `use-case-idea-to-prd` | product-research | application | ux-researcher |
| `use-case-prd-to-tracker-work` | product-research | application | ux-researcher |
| `use-case-product-discovery` | product-research | application | ux-researcher |
| `use-case-redesign-brief` | product-research | application | ux-researcher |
| `use-case-product-flow-coordination` | product-research | application | Product flow coordination |

Every command is verb-first, lives in the `admin` plugin and runs the workflow of the same name in the owning plugin.

| Command | Workflow |
|---|---|
| `/admin:add-rule` | `use-case-add-rule` |
| `/admin:audit-prompts` | `use-case-audit-prompts` |
| `/admin:find-enforcement-opportunities` | `use-case-find-enforcement-opportunities` |
| `/admin:curate-wiki` | `use-case-curate-wiki` |
| `/admin:extract-components` | `use-case-extract-components` |
| `/admin:create-tracker-issue` | `use-case-create-tracker-issue` |
| `/admin:init-product` | `use-case-init-product` |
| `/admin:write-plan` | `use-case-write-plan` |
| `/admin:plan-my-cycle` | `use-case-plan-my-cycle` |
| `/admin:backport` | `use-case-backport` |
| `/admin:promote` | `use-case-promote` |
| `/admin:retarget-branch` | `use-case-retarget-branch` |
| `/admin:ship` | `use-case-ship` |
| `/admin:auq` | `use-case-auq` |
| `/admin:triage-dependabot` | `use-case-triage-dependabot` |
| `/admin:triage-inbox` | `use-case-triage-inbox` |
| `/admin:triage-pr-comments` | `use-case-triage-pr-comments` |
| `/admin:triage-sentry-nonprod` | `use-case-triage-sentry-nonprod` |
| `/admin:triage-sentry-prod` | `use-case-triage-sentry-prod` |
| `/admin:init-design` | `use-case-init-design` |
| `/admin:create-web-page` | `use-case-create-web-page` |
| `/admin:product-discovery` | `use-case-product-discovery` |
| `/admin:redesign-brief` | `use-case-redesign-brief` |
| `/admin:refresh-web-page` | `use-case-refresh-web-page` |

## Skill notes

- **Vocabulary:** `vocabulary-port` (every concept a skill may name, its vocabulary key, and the stop-ask-save protocol for an undefined key).
- **Language and schemas:** `typescript-rules`, `zod-schema-rules`.
- **Frontend:** `react-component-rules`, `frontend-api-rules`, `storybook-rules`, `app-routing-rules`, `load-speed-reviewing` (eng-reviewer), `test-architecture-rules` (QA).
- **Backend:** `ddd-cqrs-rules`, `serverless-rules`.
- **Context and CI:** `agent-behavior-rules` (weigh per-session token cost; also scheduled, headless and cloud-run work), `ci-failure-fixing` (parallel CI diagnose-and-fix).
- **Git flow by repo roles:** `use-case-checks-preflight` (report-only checks before a ticket), `use-case-hotfix`, `use-case-backport` (merges the base into the integration branch); they read the base, integration and release branches and the tool keys from the repo's vocabulary (concepts in `vocabulary-port`).
- **Generalized:** `use-case-ship` (ship a PR end to end by repo roles), `use-case-triage-sentry-prod`, `use-case-triage-sentry-nonprod`, `use-case-triage-dependabot`, `analytics-tracking-auditing`, `use-case-idea-to-prd`, `use-case-prd-to-tracker-work`, `use-case-write-support-articles`, `test-suite-auditing`, `migration-schema-persisting` (also PR split and release sequencing), `sst-stage-operating` (CloudFormation export removal, secret fixes, full stage wipe); each reads its tools and paths from the repo's vocabulary keys.
- **New apps:** `satellite-app-linking`.
- **Shell and environment:** `plugins/guard/hooks/guards/` (`guard-prod-curl-pkill.sh`, `guard-aws-stripe-destructive.sh`, `guard-lockfiles.sh`, `guard-worktree-rm.sh`, `guard-test-invocation.sh`).
- **Working style:** `principles-coding`, `verification-bug-fixing` (QA), `agent-behavior-rules`, `monorepo-health-check` (dev-ex), `shared-engineer-roles`.
- **Session:** capture learnings (see `agent-behavior-rules` for session reflection).
- **Feature work:** `agentic-manager-product-design-ui-prototype-design` (after `use-case-idea-to-prd`, before `use-case-prd-to-tracker-work`).
- **Orchestration and review:** `routing-doing` (long-form steps of the orchestrator agent), `skills-organization-adding` (the knowledge-entry skill: place skills, fold corpora, extract external packages, add one rule).
- **Test corpus and strategy:** `test-suite-auditing` (QA; strategy, layer placement, corpus and import-time modes; also e2e spec drift after merges).
- **Setup:** `scripts/setup/setup.py` (vocabulary keys, prerequisites and plugins; a tool, not a plugin skill).
- **Coders:** `spec-driven-coding` (research, scope, test-first, verify and report rules shared by every coder agent).
- **Planning:** `plan` (one plan skill for every task size: small one-line plan and proceed, medium 5-bullet plan then go-ahead, large spec first then writing plans parallel then go-ahead), `plan-braining` (command alias for `plan` — the toolkit parallel of the superpowers plugin `plan-braining` skill).
- **Craft rules:** `frontend-craft-rules` (performance, forms, touch and keyboard, mobile-web, AI-code cleanup, UI review standards), `foundations-rules` (hierarchy, spacing, states, surfaces, polish), `color-rules`, `typography-rules`, `sweep-pre-launch` (QA).
- **Design references:** `agentic-manager-product-design-ui-prototype-design` carries the Mobbin and Refero reference search and the reference-first method in its references.
- **Wiki curation:** `use-case-curate-wiki` (propose and approve wiki updates from raw sources, user-invoked) reads the repo's `Wiki ...` keys via its alias command `use-case-curate-wiki`; governed by `docs-rules` which enforces that all docs live in `docs/raw_sources/` first.
- **Ported from `~/.claude`:** `use-case-extract-components` (extract, set up and audit a component library; long detail in references); the `manager-entry-manager-onboard` skill (in `management`) layers a personal entry shell on a repo's own one.
- **Typed skills and utilities:** `handoff-giving` (note for a teammate taking over), `pr-hygiene-gating` (pre-PR hygiene gate and PR body lint), `migration-schema-persisting` (platform; when a change must split into separate PRs), `sst-stage-operating` (missing or unbound secret), `declutter-cleanup` (dev-ex; delete landed branches and worktrees); the long steps live in each skill's `references/`.
- **Cache skills:** `cache-adding` (engineering; manages the catalog cache for design-system/component lookups).
- **Personal copy:** `copy-building` (drafts personal-site copy and work notes from a brief and claim ledger; only ledger claims may appear) and `copy-reviewing` (hard copy review; one engine, one reference per content type). Builder/reviewer split: the reviewer runs in a fresh context, max two rounds. The `copywriter` plugin is housed in this repo for now and is intended to move to its own repository later.
- **Moved out:** the resume/cover-letter skills live in the separate `leo-personal-life-plugin` repository.

## Skills by phase

The skill folders are flat (`skills/<name>/`); each skill's spec-driven development phase is listed here.

- **0-core:** `slide-artifact-creating`, `handoff-giving`, `team-message-writing`, `vocabulary-port`, `infra-adapters-vocabulary`, `main`, `question-asking`, `manager-entry-agent-soul`, `progress-showing`, `roots-composing`
- **1-specify:** `use-case-idea-to-prd`, `agentic-manager-product-design-ui-prototype-design`, `use-case-write-support-articles`, `agentic-manager-product-design-ux-rules`
- **2-plan:** `issue-tracker-creating`, `principles-coding`, `use-case-prd-to-tracker-work`, `use-case-triage-sentry-prod`, `use-case-triage-sentry-nonprod`, `use-case-checks-preflight`, `migration-schema-persisting` (platform)
- **3-implement:** `serverless-rules`, `spec-driven-coding`, `ddd-cqrs-rules`, `agentic-manager-product-design-ui-motion-rules`, `load-speed-reviewing`, `product-eng-scaffold-backend-module`, `react-component-rules`, `frontend-api-rules`, `app-routing-rules`, `storybook-rules`, `typescript-rules`, `zod-schema-rules`
- **4-verify:** `convention-auditing` (eng-reviewer), `verification-bug-fixing` (QA), `agentic-manager-product-design-reviewer-critique-review` (ui-designer-reviewer), `pr-hygiene-gating`, `test-architecture-rules` (QA) `sweep-pre-launch` (QA; whole-app ship check before a launch), `frontend-craft-rules` (eng-reviewer; UI diff standards).
- **5-ship:** `releases-releasing` (platform), `use-case-backport` (platform), `use-case-retarget-branch` (platform); `use-case-ship`, `use-case-promote` (platform — release manager); `sign-off-giving` (QA — independent sign-off before ship)
- **6-maintain:** `use-case-curate-wiki`, `use-case-hotfix` (prod-ops); `ci-failure-fixing`, `sst-stage-operating` (platform)
- **7-analysis:** `use-case-extract-components`, `declutter-cleanup` (dev-ex), `monorepo-health-check` (dev-ex), `test-suite-auditing`, `analytics-tracking-auditing`, `docs-rules` (librarian)
- **8-agent-improvement:** `skills-organization-adding` (dev-ex), `agent-behavior-rules`, `prompt-auditing` (dev-ex), `enforcement-opportunities-finding` (dev-ex), `scaffold-exercises` (dev-ex), `teaching` (dev-ex), `questionnaire-sending` (dev-ex), `wizard` (dev-ex)

## Deleted plugins

`orchestrator-review`, `orchestrator-plan` (replaced by `manager-entry`), `product-code`, `product-ideate` and `product-design-ui` are deleted; their skills moved to `manager-entry`, `product` and `shared` per the mapping above. See `docs/raw_sources/plugin-reorganization-plan.md`.
