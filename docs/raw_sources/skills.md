# Skills and agents

Agents (preloaded skills per agent are in each plugin's `agents/` folder): `manager-entry` (org-wide Tech Lead / EM orchestrator); `ux-researcher`, `pm-reviewer`, `ui-designer`, `ui-designer-reviewer`, `eng`, `eng-reviewer`; `platform` (release manager / DevOps); `dev-ex` and `dev-ex-reviewer`.

## Skill → plugin → layer mapping

| Skill | Plugin | Layer | Role |
|---|---|---|---|
| `use-case-idea-to-prd` | product-research | domain | ux-researcher |
| `init-product-context` | product-research | domain | ux-researcher |
| `use-case-prd-to-tracker-work` | product-research | application | ux-researcher |
| `create-tracker-issue` | product-research | domain | ux-researcher |
| `reviewing` | product-research | domain | ux-researcher |
| `email-practices` | product-research | domain | ui-designer |
| `plg` | product-research | domain | ux-researcher |
| `site-ui-refresh` | product-research | domain | ux-researcher |
| `canvas-spec` | ui-design | domain | ui-designer |
| `ui-motion-rules` | ui-design | domain | ui-designer |
| `ui-prototype-design` | ui-design | domain | ui-designer |
| `prototype-before-plan` | ui-design | application | ui-designer |
| `foundations-rules` | visual | domain | library (visual foundations) |
| `color-rules` | visual | domain | library (visual foundations) |
| `typography-rules` | visual | domain | library (visual foundations) |
| `web-design-rules` | visual | domain | library (web design) |
| `slide-design-rules` | visual | domain | library (slide design) |
| `visual-critique-review` | visual | domain | library (visual review) |
| `user-journey-flow-design` | ui-design | domain | ui-designer |
| `ux-rules` | ui-design | domain | ui-designer |
|| `ui-critique-review` | ui-design | domain | ui-designer-reviewer ||
|| `coder-spec-driven` | engineering | domain | eng ||
|| `ddd-cqrs-backend` | engineering | domain | eng ||
|| `auth` | engineering | domain | eng ||
|| `email` | engineering | domain | eng ||
|| `serverless-backend` | engineering | domain | eng ||
| `frontend-api-layer` | engineering | domain | eng |
| `react-component-rules` | engineering | domain | eng |
| `frontend-craft-rules` | engineering | domain | eng |
| `app-routing-rules` | engineering | domain | eng |
| `typescript-rules` | engineering | domain | eng |
| `zod-schema-rules` | engineering | domain | eng |
| `coding-principles` | engineering | domain | eng |
| `frontend-engineering` | engineering | domain | eng |
| `command-to-skill-alias` | dev-ex | domain | DevEx |
| `cut-text` | dev-ex | domain | DevEx |
| `resume-e2e-audit` | dev-ex | domain | DevEx |
| `receiving-code-review` | dev-ex | domain | DevEx |
| `using-git-worktrees` | dev-ex | domain | DevEx |
| `verification-before-completion` | dev-ex | domain | DevEx |
| `writing-skills` | dev-ex | domain | DevEx |
| `adopt-skills-library` | dev-ex | domain | DevEx |
| `scaffold-exercises` | dev-ex | domain | DevEx |
| `teach` | dev-ex | domain | DevEx |
| `to-questionnaire` | dev-ex | domain | DevEx |
| `wizard` | dev-ex | domain | DevEx |
| `extract-components` | engineering | domain | eng |
| `satellite-app-linking` | platform | domain | eng |
| `ci-failure-fixing` | qa | domain | eng |
| `preflight-checks` | platform | domain | eng |
| `pr-hygiene-gate` | platform | domain | eng |
| `reviewer-convention-audit` | engineering | domain | eng-reviewer |
| `reviewer-frontend-load-speed` | engineering | domain | eng-reviewer |
| `debug-bug-fix-verification` | qa | domain | QA |
| `test-architecture-rules` | qa | domain | QA |
| `test-suite-audit` | qa | domain | QA |
| `e2e-score-to-max` | qa | domain | QA |
| `sign-off` | qa | domain | QA |
| `pre-launch-sweep` | qa | domain | QA |
|| `journey-walk` | qa | domain | QA ||
|| `accessibility-engineering` | qa | domain | QA ||
|| `browser-testing-with-devtools` | qa | domain | QA ||
| `security-rules` | engineering | domain | eng |
| `security-pre-launch-sweep` | security | domain | Security |
| `security-sign-off` | security | domain | Security |
|| `analytics-tracking-audit` | dev-ex | domain | DevEx ||
|| `code-simplification` | dev-ex | domain | DevEx ||
|| `constraint-driven-development` | dev-ex | domain | DevEx ||
|| `source-driven-development` | dev-ex | domain | DevEx ||
| `use-case-nonprod-error-triage` | triage | application | Product Ops |
| `use-case-prod-error-triage` | triage | application | Product Ops |
| `use-case-prod-error-resolution` | triage | application | Product Ops |
| `use-case-triage-dependabot` | triage | application | Product Ops |
| `use-case-triage-inbox` | triage | application | Product Ops |
| `use-case-plan-my-cycle` | product-research | application | Product Ops |
| `use-case-triage-pr-comments` | triage | application | Product Ops |
| `use-case-write-support-articles` | documentation | application | Product Ops |
| `ship` | release | domain | platform |
| `preferences` | session | infra | Personal |
| `handoff` | documentation | domain | Communication |
| `write-team-messages` | documentation | domain | Communication |
| `create-slides-artifact` | documentation | domain | Communication |
| `decision-artifact` | documentation | domain | Communication |
| `tracker-port` | integrations | domain | Adapters |
| `artifact-port` | integrations | domain | Adapters |
| `support-inbox-port` | integrations | domain | Adapters |
| `error-monitor-port` | integrations | domain | Adapters |
| `library-docs-port` | integrations | domain | Adapters |
| `tables-airtable` | integrations | infra | Adapters |
| `support-inbox-intercom` | integrations | infra | Adapters |
| `feature-flags-launchdarkly` | integrations | infra | Adapters |
| `tracker-linear` | integrations | infra | Adapters |
| `error-monitor-sentry` | integrations | infra | Adapters |
| `chat-slack` | integrations | infra | Adapters |
| `analytics-posthog` | integrations | infra | Adapters |
| `vocabulary-adapters` | integrations | infra | Registry |
||| `agent-behavior-rules` | session | domain | Soft skills ||
||| `context-engineering` | session | domain | Soft skills ||
|| `routing` | management | domain | Soft skills ||
|| `dev-servers` | dev-ex | domain | Soft skills ||
|| `impersonate-role` | management | domain | Soft skills ||
|| `rebuild-wiki` | documentation | domain | Librarian (wiki rebuild) ||
|| `wiki-guidelines` | documentation | domain | Librarian (wiki guidelines) ||
|| `merge-gate` | platform | domain | platform ||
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
| `assign-issue` | management | domain | Tech Lead / EM |
| `docs-governance` | documentation | domain | Librarian (docs governance) |
| `copy-building` | copywriting | domain | Personal copy |
| `copy-reviewing` | copywriting | domain | Personal copy |
| `browser-port` | integrations | infra | Adapters |
| `browser-claude-in-chrome` | integrations | infra | Adapters |
| `browser-os-neo` | integrations | infra | Adapters |
| `design-repository-port` | integrations | infra | Adapters |
| `design-repository-refero` | integrations | infra | Adapters |
| `design-repository-mobbin` | integrations | infra | Adapters |
| `artifact-claude` | integrations | infra | Adapters |
| `artifact-local` | integrations | infra | Adapters |
| `artifact-opendesign` | integrations | infra | Adapters |
| `ui-design-reviewer-template` | ui-design | infra | Souls |
| `ui-design-builder-template` | ui-design | infra | Souls |
| `ui-design-builder-agent-soul` | ui-design | infra | Souls |
| `ui-design-reviewer-agent-soul` | ui-design | infra | Souls |
| `ux-researcher-agent-soul` | product-research | infra | Souls |
| `design-system-agents-md` | ui-design | domain | Designer |
| `design-system-cmp-checks` | ui-design | domain | Designer |
| `design-system-components` | ui-design | domain | Designer |
| `design-system-contracts` | ui-design | domain | Designer |
| `design-system-decision-map` | ui-design | domain | Designer |
| `design-system-harness` | ui-design | domain | Designer |
| `design-system-rules` | ui-design | domain | Designer |
| `design-system-templates` | ui-design | domain | Designer |
| `design-system-tokens` | ui-design | domain | Designer |
| `design-system-triage` | ui-design | domain | Designer |
| `ui-copy-rules` | ui-design | domain | Designer |
| `ui-critique-review` | ui-design | domain | Designer |
| `visual-design` | visual | domain | visual-designer-builder / visual-designer-reviewer |
| `diagram-design` | visual | domain | visual-designer-builder |
| `design-md-model` | visual | domain | library (DESIGN.md model and compliance gate) |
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
| `use-case-prod-error-triage` | Triage unresolved PROD errors | `workflows/prod-error-triage.yml` |
| `use-case-nonprod-error-triage` | Triage unresolved NON-PROD errors | `workflows/nonprod-error-triage.yml` |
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
| `use-case-product-flow-coordination` | product-research | application | Product flow coordination |

Every command in `plugins/admin/commands/` is a thin alias of a skill, except `auq`, a standalone command that calls `ask-user` on the pending decision ("auq" means ask-user). `triage-sentry-nonprod` and `triage-sentry-prod` alias `use-case-nonprod-error-triage` and `use-case-prod-error-triage`, `add-skills-to-organization` and `add-rule` alias `add-skills-to-organization` (the latter its add-one-rule mode). `init-product` and `init-design` alias `init-product-context` and `domain-visual-init-design-context`. `triage-inbox` and `triage-pr-comments` alias `use-case-triage-inbox` and `use-case-triage-pr-comments`. `plan-my-cycle` aliases `use-case-plan-my-cycle`. `whats-next` aliases `whats-next` ("what is next"); `pb` aliases `whats-next` (the progress bar). Commands that share their skill's name: `curate-wiki`, `hotfix`, `ship`, `promote`, `backport`, `retarget-branch`, `create-tracker-issue`, `extract-components`, `session-prompt-audit`, `triage-dependabot`, `find-enforcement-opportunities`.

## Skill notes

- **Vocabulary:** `vocabulary-port` (every concept a skill may name, its vocabulary key, and the stop-ask-save protocol for an undefined key).
- **Language and schemas:** `typescript-rules`, `zod-schema-rules`.
- **Frontend:** `react-component-rules`, `frontend-api-layer`, `storybook-rules`, `app-routing-rules`, `reviewer-frontend-load-speed` (eng-reviewer), `test-architecture-rules` (QA).
- **Backend:** `ddd-cqrs-backend`, `serverless-backend`.
- **Context and CI:** `agent-behavior-rules` (weigh per-session token cost; also scheduled, headless and cloud-run work), `ci-failure-fixing` (parallel CI diagnose-and-fix).
- **Git flow by repo roles:** `preflight-checks` (report-only checks before a ticket), `hotfix`, `backport` (merges the base into the integration branch); they read the base, integration and release branches and the tool keys from the repo's vocabulary (concepts in `vocabulary-port`).
- **Generalized:** `ship` (ship a PR end to end by repo roles), `use-case-prod-error-triage`, `use-case-nonprod-error-triage`, `use-case-triage-dependabot`, `analytics-tracking-audit`, `use-case-idea-to-prd`, `use-case-prd-to-tracker-work`, `use-case-write-support-articles`, `test-suite-audit`, `persisted-schema-migration` (also PR split and release sequencing), `sst-stage-ops` (CloudFormation export removal, secret fixes, full stage wipe); each reads its tools and paths from the repo's vocabulary keys.
- **New apps:** `satellite-app-linking`.
- **Shell and environment:** `plugins/guard/hooks/guards/` (`guard-prod-curl-pkill.sh`, `guard-aws-stripe-destructive.sh`, `guard-lockfiles.sh`, `guard-worktree-rm.sh`, `guard-test-invocation.sh`).
- **Working style:** `coding-principles`, `debug-bug-fix-verification` (QA), `agent-behavior-rules`, `monorepo-health-check` (dev-ex), `shared-engineer-roles`.
- **Session:** capture learnings (see `agent-behavior-rules` for session reflection).
- **Feature work:** `agentic-manager-product-design-ui-prototype-design` (after `use-case-idea-to-prd`, before `use-case-prd-to-tracker-work`).
- **Orchestration and review:** `routing` (long-form steps of the orchestrator agent), `add-skills-to-organization` (the knowledge-entry skill: place skills, fold corpora, extract external packages, add one rule).
- **Test corpus and strategy:** `test-suite-audit` (QA; strategy, layer placement, corpus and import-time modes; also e2e spec drift after merges).
- **Setup:** `scripts/setup/setup.py` (vocabulary keys, prerequisites and plugins; a tool, not a plugin skill).
- **Coders:** `coder-spec-driven` (research, scope, test-first, verify and report rules shared by every coder agent).
- **Planning:** `plan` (one plan skill for every task size: small one-line plan and proceed, medium 5-bullet plan then go-ahead, large spec first then writing plans parallel then go-ahead), `brainstorm` (command alias for `plan` — the toolkit parallel of the superpowers plugin `brainstorm` skill).
- **Craft rules:** `frontend-craft-rules` (performance, forms, touch and keyboard, mobile-web, AI-code cleanup, UI review standards), `foundations-rules` (hierarchy, spacing, states, surfaces, polish), `color-rules`, `typography-rules`, `pre-launch-sweep` (QA).
- **Design references:** `agentic-manager-product-design-ui-prototype-design` carries the Mobbin and Refero reference search and the reference-first method in its references.
- **Wiki curation:** `curate-wiki` (propose and approve wiki updates from raw sources, user-invoked) reads the repo's `Wiki ...` keys via its alias command `curate-wiki`; governed by `docs-governance` which enforces that all docs live in `docs/raw_sources/` first.
- **Ported from `~/.claude`:** `extract-components` (extract, set up and audit a component library; long detail in references); the `manager-entry-manager-onboard` skill (in `management`) layers a personal entry shell on a repo's own one.
- **Typed skills and utilities:** `handoff` (note for a teammate taking over), `pr-hygiene-gate` (pre-PR hygiene gate and PR body lint), `persisted-schema-migration` (platform; when a change must split into separate PRs), `sst-stage-ops` (missing or unbound secret), `declutter-cleanup` (dev-ex; delete landed branches and worktrees); the long steps live in each skill's `references/`.
- **Cache skills:** `add-catalog-cache` (engineering; manages the catalog cache for design-system/component lookups).
- **Personal copy:** `copy-building` (drafts personal-site copy and work notes from a brief and claim ledger; only ledger claims may appear) and `copy-reviewing` (hard copy review; one engine, one reference per content type). Builder/reviewer split: the reviewer runs in a fresh context, max two rounds. The `copywriter` plugin is housed in this repo for now and is intended to move to its own repository later.
- **Moved out:** the resume/cover-letter skills live in the separate `leo-personal-life-plugin` repository.

## Skills by phase

The skill folders are flat (`skills/<name>/`); each skill's spec-driven development phase is listed here.

- **0-core:** `create-slides-artifact`, `handoff`, `write-team-messages`, `vocabulary-port`, `infra-adapters-vocabulary`, `whats-next`, `main`, `auq`, `manager-entry-agent-soul`, `progress-bar`, `composition-root`
- **1-specify:** `use-case-idea-to-prd`, `agentic-manager-product-design-ui-prototype-design`, `use-case-write-support-articles`, `agentic-manager-product-design-ux-rules`
- **2-plan:** `create-tracker-issue`, `coding-principles`, `use-case-prd-to-tracker-work`, `use-case-prod-error-triage`, `use-case-nonprod-error-triage`, `preflight-checks`, `persisted-schema-migration` (platform)
- **3-implement:** `serverless-backend`, `coder-spec-driven`, `ddd-cqrs-backend`, `agentic-manager-product-design-ui-motion-rules`, `reviewer-frontend-load-speed`, `product-eng-scaffold-backend-module`, `react-component-rules`, `frontend-api-layer`, `app-routing-rules`, `storybook-rules`, `typescript-rules`, `zod-schema-rules`
- **4-verify:** `reviewer-convention-audit` (eng-reviewer), `debug-bug-fix-verification` (QA), `agentic-manager-product-design-reviewer-critique-review` (ui-designer-reviewer), `pr-hygiene-gate`, `test-architecture-rules` (QA) `pre-launch-sweep` (QA; whole-app ship check before a launch), `frontend-craft-rules` (eng-reviewer; UI diff standards).
- **5-ship:** `git-flow-release` (platform), `backport` (platform), `retarget-branch` (platform); `ship`, `promote` (platform — release manager); `sign-off` (QA — independent sign-off before ship)
- **6-maintain:** `curate-wiki`, `hotfix` (prod-ops); `ci-failure-fixing`, `sst-stage-ops` (platform)
- **7-analysis:** `extract-components`, `declutter-cleanup` (dev-ex), `monorepo-health-check` (dev-ex), `test-suite-audit`, `analytics-tracking-audit`, `docs-governance` (librarian)
- **8-agent-improvement:** `add-skills-to-organization` (dev-ex), `agent-behavior-rules`, `session-prompt-audit` (dev-ex), `find-enforcement-opportunities` (dev-ex), `scaffold-exercises` (dev-ex), `teach` (dev-ex), `to-questionnaire` (dev-ex), `wizard` (dev-ex)

## Deleted plugins

`orchestrator-review`, `orchestrator-plan` (replaced by `manager-entry`), `product-code`, `product-ideate` and `product-design-ui` are deleted; their skills moved to `manager-entry`, `product` and `shared` per the mapping above. See `docs/raw_sources/plugin-reorganization-plan.md`.
