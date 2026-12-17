# Skills and agents

Agents (preloaded skills per agent are in each plugin's `agents/` folder): `manager-entry` (org-wide Tech Lead / EM orchestrator); `ux-researcher`, `pm-reviewer`, `ui-designer`, `ui-designer-reviewer`, `eng`, `eng-reviewer`; `platform` (release manager / DevOps); `dev-ex` and `dev-ex-reviewer`.

## Skill → plugin → layer mapping

| Skill | Plugin | Layer | Role |
|---|---|---|---|
| `use-case-idea-to-prd` | product-research | domain | ux-researcher |
| `init-product-context` | product-research | domain | ux-researcher |
| `use-case-prd-to-tracker-work` | application | application | ux-researcher |
| `create-tracker-issue` | product-research | domain | ux-researcher |
| `reviewing` | product-research | domain | ux-researcher |
| `email-practices` | product-research | domain | ui-designer |
| `plg` | product-research | domain | ux-researcher |
| `site-ui-refresh` | product-research | domain | ux-researcher |
| `agentic-manager-product-design-canvas-spec` | product | domain | ui-designer |
| `agentic-manager-product-design-ui-motion-rules` | product | domain | ui-designer |
| `agentic-manager-product-design-ui-prototype-design` | product | domain | ui-designer |
| `foundations-rules` | visual | domain | library (visual foundations) |
| `color-rules` | visual | domain | library (visual foundations) |
| `typography-rules` | visual | domain | library (visual foundations) |
| `web-design-rules` | visual | domain | library (web design) |
| `slide-design-rules` | visual | domain | library (slide design) |
| `visual-critique-review` | visual | domain | library (visual review) |
| `domain-visual-init-design-context` | visual | domain | library (DESIGN.md init) |
| `agentic-manager-product-design-user-journey-flow-design` | product | domain | ui-designer |
| `agentic-manager-product-design-ux-rules` | product | domain | ui-designer |
|| `agentic-manager-product-design-reviewer-critique-review` | product | domain | ui-designer-reviewer ||
|| `product-eng-coder-spec-driven` | engineering | domain | eng ||
|| `product-eng-ddd-cqrs-backend` | engineering | domain | eng ||
|| `product-eng-auth` | engineering | domain | eng ||
|| `product-eng-email` | engineering | domain | eng ||
|| `product-eng-serverless-backend` | engineering | domain | eng ||
| `product-eng-frontend-api-layer` | engineering | domain | eng |
| `product-eng-react-component-rules` | engineering | domain | eng |
| `product-eng-frontend-craft-rules` | engineering | domain | eng |
| `product-eng-app-routing-rules` | engineering | domain | eng |
| `product-eng-typescript-rules` | engineering | domain | eng |
| `product-eng-zod-schema-rules` | engineering | domain | eng |
| `product-eng-coding-principles` | engineering | domain | eng |
| `product-eng-scaffold-backend-module` | engineering | domain | eng |
| `command-to-skill-alias` | dev-ex | domain | DevEx |
| `cut-text` | dev-ex | domain | DevEx |
| `resume-e2e-audit` | dev-ex | domain | DevEx |
| `product-eng-extract-components` | engineering | domain | eng |
| `satellite-app-linking` | product | domain | eng |
| `ci-failure-fixing` | product | domain | eng |
| `preflight-checks` | product | domain | eng |
| `pr-hygiene-gate` | product | domain | eng |
| `product-eng-reviewer-convention-audit` | engineering | domain | eng-reviewer |
| `product-eng-reviewer-frontend-load-speed` | engineering | domain | eng-reviewer |
| `debug-bug-fix-verification` | qa | domain | QA |
| `test-architecture-rules` | qa | domain | QA |
| `test-suite-audit` | qa | domain | QA |
| `e2e-score-to-max` | qa | domain | QA |
| `sign-off` | qa | domain | QA |
| `pre-launch-sweep` | qa | domain | QA |
| `journey-walk` | qa | domain | QA |
| `product-eng-security-rules` | engineering | domain | eng |
| `security-pre-launch-sweep` | security | domain | Security |
| `security-sign-off` | security | domain | Security |
| `analytics-tracking-audit` | dev-ex | domain | DevEx |
| `use-case-nonprod-error-triage` | application | application | Product Ops |
| `use-case-prod-error-triage` | application | application | Product Ops |
| `use-case-prod-error-resolution` | application | application | Product Ops |
| `use-case-triage-dependabot` | application | application | Product Ops |
| `use-case-triage-inbox` | application | application | Product Ops |
| `use-case-plan-my-cycle` | application | application | Product Ops |
| `use-case-triage-pr-comments` | application | application | Product Ops |
| `use-case-write-support-articles` | application | application | Product Ops |
| `ship` | platform | domain | platform |
| `preferences` | management | infra | Personal |
| `admin-dependencies` | admin | infra | Dependencies |
| `manager-entry-dependencies` | infra-management | infra | Dependencies |
| `shared-dependencies` | common | domain | Dependencies |
| `comms-dependencies` | management | domain | Dependencies |
| `handoff` | management | domain | Communication |
| `write-team-messages` | management | domain | Communication |
| `create-slides-artifact` | documentation | domain | Communication |
| `decision-artifact` | documentation | domain | Communication |
| `dev-ex-dependencies` | dev-ex | domain | Dependencies |
| `port-tracker` | ports | domain | Adapters |
| `port-support-inbox` | ports | domain | Adapters |
| `port-error-monitor` | ports | domain | Adapters |
| `port-library-docs` | ports | domain | Adapters |
| `infra-adapters-airtable` | adapters | infra | Adapters |
| `infra-adapters-intercom` | adapters | infra | Adapters |
| `infra-adapters-launchdarkly` | adapters | infra | Adapters |
| `infra-adapters-linear` | adapters | infra | Adapters |
| `infra-adapters-sentry` | adapters | infra | Adapters |
| `infra-adapters-slack` | adapters | infra | Adapters |
| `infra-adapters-posthog` | adapters | infra | Adapters |
| `infra-adapters-vocabulary` | adapters | infra | Registry |
|| `agent-behavior-rules` | management | domain | Soft skills ||
|| `routing` | management | domain | Soft skills ||
|| `manager-entry-manager-onboard` | management | domain | Soft skills ||
|| `shared-engineer-roles` | common | domain | Soft skills ||
|| `dev-servers` | dev-ex | domain | Soft skills ||
|| `impersonate-role` | management | domain | Soft skills ||
|| `rebuild-wiki` | documentation | domain | Librarian (wiki rebuild) ||
|| `wiki-guidelines` | documentation | domain | Librarian (wiki guidelines) ||
|| `merge-gate` | platform | domain | platform ||
|| `port-analytics` | ports | domain | Registry ||
| `port-vocabulary` | ports | domain | Registry |
| `use-case-refresh-ui` | application | application | Tech Lead / EM |
| `use-case-bugfix` | application | application | Tech Lead / EM |
| `use-case-create-feature` | application | application | Tech Lead / EM |
| `use-case-refactor` | application | application | Tech Lead / EM |
| `use-case-write-docs` | application | application | Tech Lead / EM |
| `use-case-add-content` | application | application | Tech Lead / EM |
| `use-case-docs-consistency-audit` | application | application | Tech Lead / EM |
| `use-case-umbrella-pr-ship` | application | application | Tech Lead / EM |
| `use-case-designer-quality-review` | application | application | Tech Lead / EM |
| `assign-issue` | management | domain | Tech Lead / EM |
| `docs-governance` | documentation | domain | Librarian (docs governance) |
| `copy-building` | copywriting | domain | Personal copy |
| `copy-reviewing` | copywriting | domain | Personal copy |
| `adapters-claude-artifact` | adapters | infra | Adapters |
| `manager-entry-template-design-reviewer` | souls | infra | Souls |
| `manager-entry-template-design` | souls | infra | Souls |
| `ui-design-builder-soul` | souls | infra | Souls |
| `ui-design-reviewer-soul` | souls | infra | Souls |
| `ux-researcher-agent-soul` | souls | infra | Souls |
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
| `design-md-model` | visual | domain | library (DESIGN.md model and compliance gate) |
| `eng-agent-soul` | souls | infra | eng |
| `eng-reviewer-agent-soul` | souls | infra | eng-reviewer |
| `pm-reviewer-agent-soul` | souls | infra | pm-reviewer |
| `ui-designer-agent-soul` | souls | infra | ui-designer |
| `prototype-builder-agent-soul` | souls | infra | ui-designer |
| `prototype-reviewer-agent-soul` | souls | infra | ui-designer |
| `ui-designer-reviewer-agent-soul` | souls | infra | ui-designer-reviewer |
| `qa-agent-soul` | souls | infra | QA |
| `security-agent-soul` | souls | infra | Security |
| `visual-designer-visual-design-builder-agent-soul` | souls | infra | visual-designer-builder |
| `visual-designer-visual-design-reviewer-agent-soul` | souls | infra | visual-designer-reviewer |
| `copywriter-builder-agent-soul` | souls | infra | Personal copy |
| `copywriter-reviewer-agent-soul` | souls | infra | Personal copy |
| `librarian-builder-agent-soul` | souls | infra | Librarian |
| `librarian-reviewer-agent-soul` | souls | infra | Librarian |
| `platform-agent-soul` | souls | infra | platform |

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
| `use-case-designer-quality-review` | Review design quality before implementation | — |

## Workflow skills (no separate skill, invoked via workflow)

| Skill | Plugin | Layer | Role |
|---|---|---|---|
| `use-case-idea-to-prd` | application | application | ux-researcher |
| `use-case-prd-to-tracker-work` | application | application | ux-researcher |
| `use-case-product-flow-coordination` | application | application | Product flow coordination |

Every command in `plugins/admin/commands/` is a thin alias of a skill, except `auq`, a standalone command that calls `ask-user` on the pending decision ("auq" means ask-user). `triage-sentry-nonprod` and `triage-sentry-prod` alias `use-case-nonprod-error-triage` and `use-case-prod-error-triage`, `add-skills-to-organization` and `add-rule` alias `domain-dev-ex-add-skills-to-organization` (the latter its add-one-rule mode). `init-product` and `init-design` alias `init-product-context` and `domain-visual-init-design-context`. `triage-inbox` and `triage-pr-comments` alias `use-case-triage-inbox` and `use-case-triage-pr-comments`. `plan-my-cycle` aliases `use-case-plan-my-cycle`. `whats-next` aliases `whats-next` ("what is next"); `pb` aliases `whats-next` (the progress bar). Commands that share their skill's name: `curate-wiki`, `hotfix`, `ship`, `promote`, `backport`, `retarget-branch`, `create-tracker-issue`, `extract-components`, `session-prompt-audit`, `triage-dependabot`, `find-enforcement-opportunities`.

## Skill notes

- **Vocabulary:** `port-vocabulary` (every concept a skill may name, its vocabulary key, and the stop-ask-save protocol for an undefined key).
- **Language and schemas:** `product-eng-typescript-rules`, `product-eng-zod-schema-rules`.
- **Frontend:** `product-eng-react-component-rules`, `product-eng-frontend-api-layer`, `product-eng-storybook-rules`, `product-eng-app-routing-rules`, `product-eng-reviewer-frontend-load-speed` (eng-reviewer), `test-architecture-rules` (QA).
- **Backend:** `product-eng-ddd-cqrs-backend`, `product-eng-serverless-backend`.
- **Context and CI:** `agent-behavior-rules` (weigh per-session token cost; also scheduled, headless and cloud-run work), `ci-failure-fixing` (parallel CI diagnose-and-fix).
- **Git flow by repo roles:** `preflight-checks` (report-only checks before a ticket), `hotfix`, `backport` (merges the base into the integration branch); they read the base, integration and release branches and the tool keys from the repo's vocabulary (concepts in `port-vocabulary`).
- **Generalized:** `ship` (ship a PR end to end by repo roles), `use-case-prod-error-triage`, `use-case-nonprod-error-triage`, `use-case-triage-dependabot`, `analytics-tracking-audit`, `use-case-idea-to-prd`, `use-case-prd-to-tracker-work`, `use-case-write-support-articles`, `test-suite-audit`, `persisted-schema-migration` (also PR split and release sequencing), `sst-stage-ops` (CloudFormation export removal, secret fixes, full stage wipe); each reads its tools and paths from the repo's vocabulary keys.
- **New apps:** `satellite-app-linking`.
- **Shell and environment:** `plugins/guard/hooks/guards/` (`guard-prod-curl-pkill.sh`, `guard-aws-stripe-destructive.sh`, `guard-lockfiles.sh`, `guard-worktree-rm.sh`, `guard-test-invocation.sh`).
- **Working style:** `product-eng-coding-principles`, `debug-bug-fix-verification` (QA), `agent-behavior-rules`, `monorepo-health-check` (dev-ex), `shared-engineer-roles`.
- **Session:** capture learnings (see `agent-behavior-rules` for session reflection).
- **Feature work:** `agentic-manager-product-design-ui-prototype-design` (after `use-case-idea-to-prd`, before `use-case-prd-to-tracker-work`).
- **Orchestration and review:** `routing` (long-form steps of the orchestrator agent), `domain-dev-ex-add-skills-to-organization` (the knowledge-entry skill: place skills, fold corpora, extract external packages, add one rule).
- **Test corpus and strategy:** `test-suite-audit` (QA; strategy, layer placement, corpus and import-time modes; also e2e spec drift after merges).
- **Setup:** `scripts/setup/setup.py` (vocabulary keys, prerequisites and plugins; a tool, not a plugin skill).
- **Superpowers fallback:** `shared-superpowers-stand-ins` (coverage map and stand-ins when `superpowers` is absent).
- **Coders:** `product-eng-coder-spec-driven` (research, scope, test-first, verify and report rules shared by every coder agent).
- **Craft rules:** `product-eng-frontend-craft-rules` (performance, forms, touch and keyboard, mobile-web, AI-code cleanup, UI review standards), `foundations-rules` (hierarchy, spacing, states, surfaces, polish), `color-rules`, `typography-rules`, `pre-launch-sweep` (QA).
- **Design references:** `agentic-manager-product-design-ui-prototype-design` carries the Mobbin and Refero reference search and the reference-first method in its references.
- **Wiki curation:** `curate-wiki` (propose and approve wiki updates from raw sources, user-invoked) reads the repo's `Wiki ...` keys via its alias command `curate-wiki`; governed by `docs-governance` which enforces that all docs live in `docs/raw_sources/` first.
- **Ported from `~/.claude`:** `product-eng-extract-components` (extract, set up and audit a component library; long detail in references); the `manager-entry-manager-onboard` skill (in `management`) layers a personal entry shell on a repo's own one.
- **Typed skills and utilities:** `handoff` (note for a teammate taking over), `pr-hygiene-gate` (pre-PR hygiene gate and PR body lint), `persisted-schema-migration` (platform; when a change must split into separate PRs), `sst-stage-ops` (missing or unbound secret), `domain-dev-ex-declutter-cleanup` (dev-ex; delete landed branches and worktrees); the long steps live in each skill's `references/`.
- **Personal copy:** `copy-building` (drafts personal-site copy and work notes from a brief and claim ledger; only ledger claims may appear) and `copy-reviewing` (hard copy review; one engine, one reference per content type). Builder/reviewer split: the reviewer runs in a fresh context, max two rounds. The `copywriter` plugin is housed in this repo for now and is intended to move to its own repository later.
- **Moved out:** the resume/cover-letter skills live in the separate `leo-personal-life-plugin` repository.

## Skills by phase

The skill folders are flat (`skills/<name>/`); each skill's spec-driven development phase is listed here.

- **0-core:** `create-slides-artifact`, `handoff`, `shared-superpowers-stand-ins`, `write-team-messages`, `port-vocabulary`, `infra-adapters-vocabulary`, `whats-next`, `main`, `auq`, `manager-entry-agent-soul`, `domain-shared-pb`, `composition-root`
- **1-specify:** `use-case-idea-to-prd`, `agentic-manager-product-design-ui-prototype-design`, `use-case-write-support-articles`, `agentic-manager-product-design-ux-rules`
- **2-plan:** `create-tracker-issue`, `product-eng-coding-principles`, `use-case-prd-to-tracker-work`, `use-case-prod-error-triage`, `use-case-nonprod-error-triage`, `preflight-checks`, `persisted-schema-migration` (platform)
- **3-implement:** `product-eng-serverless-backend`, `product-eng-coder-spec-driven`, `product-eng-ddd-cqrs-backend`, `agentic-manager-product-design-ui-motion-rules`, `product-eng-reviewer-frontend-load-speed`, `product-eng-scaffold-backend-module`, `product-eng-react-component-rules`, `product-eng-frontend-api-layer`, `product-eng-app-routing-rules`, `product-eng-storybook-rules`, `product-eng-typescript-rules`, `product-eng-zod-schema-rules`
- **4-verify:** `product-eng-reviewer-convention-audit` (eng-reviewer), `debug-bug-fix-verification` (QA), `agentic-manager-product-design-reviewer-critique-review` (ui-designer-reviewer), `pr-hygiene-gate`, `test-architecture-rules` (QA) `pre-launch-sweep` (QA; whole-app ship check before a launch), `product-eng-frontend-craft-rules` (eng-reviewer; UI diff standards).
- **5-ship:** `git-flow-release` (platform), `backport` (platform), `retarget-branch` (platform); `ship`, `promote` (platform — release manager); `sign-off` (QA — independent sign-off before ship)
- **6-maintain:** `curate-wiki`, `hotfix` (prod-ops); `ci-failure-fixing`, `sst-stage-ops` (platform)
- **7-analysis:** `product-eng-extract-components`, `domain-dev-ex-declutter-cleanup` (dev-ex), `monorepo-health-check` (dev-ex), `test-suite-audit`, `analytics-tracking-audit`, `docs-governance` (librarian)
- **8-agent-improvement:** `domain-dev-ex-add-skills-to-organization` (dev-ex), `agent-behavior-rules`, `domain-dev-ex-session-prompt-audit` (dev-ex), `domain-dev-ex-find-enforcement-opportunities` (dev-ex)

## Deleted plugins

`orchestrator-review`, `orchestrator-plan` (replaced by `manager-entry`), `product-code`, `product-ideate` and `product-design-ui` are deleted; their skills moved to `manager-entry`, `product` and `shared` per the mapping above. See `docs/raw_sources/plugin-reorganization-plan.md`.
