# Skills and agents

Agents (preloaded skills per agent are in each plugin's `agents/` folder): `leo-manager-entry` (`plugins/leo-manager-entry/agents/leo-manager-entry.md`, org-wide Tech Lead / EM orchestrator); `leo-ux-researcher`, `leo-pm-reviewer`, `leo-ui-designer`, `leo-ui-designer-reviewer`, `leo-eng`, `leo-eng-reviewer` (`plugins/leo-agentic-manager-product/agents/` — product team; `leo-manager-entry` dispatches each product role directly); `leo-platform` (`plugins/leo-agentic-platform/agents/leo-platform.md`, release manager / DevOps); `leo-dev-ex` and `leo-dev-ex-reviewer` (`plugins/leo-repo-dev-ex/agents/`, DevEx and its reviewer sidecar).

## Skill → plugin → role mapping

| Skill | Plugin | Role |
|---|---|---|
| `leo-product-ux-research-idea-to-prd` | leo-product-research | leo-ux-researcher |
| `leo-product-ux-research-init-product-context` | leo-product-research | leo-ux-researcher |
| `leo-product-ux-research-prd-to-tracker-work` | leo-product-research | leo-ux-researcher |
| `leo-product-ux-research-create-tracker-issue` | leo-product-research | leo-ux-researcher |
| `leo-product-ux-research-reviewing` | leo-product-research | leo-ux-researcher |
|| `leo-product-ux-research-email-practices` | leo-product-research | leo-ui-designer |
| `leo-product-eng-auth` | leo-engineering | leo-eng |
| `leo-product-eng-email` | leo-engineering | leo-eng |
| `leo-product-ux-research-plg` | leo-product-research | leo-ux-researcher |
| `leo-product-ux-research-site-ui-refresh` | leo-product-research | leo-ux-researcher |
| `leo-ux-researcher` | leo-product-research | leo-ux-researcher |
| `leo-agentic-manager-product-design-canvas-spec` | leo-product | leo-ui-designer |
| `leo-agentic-manager-product-design-ui-motion-rules` | leo-product | leo-ui-designer |
| `leo-agentic-manager-product-design-ui-prototype-design` | leo-product | leo-ui-designer |
| `leo-foundations-rules` | leo-visual | library (visual foundations) |
| `leo-color-rules` | leo-visual | library (visual foundations) |
| `leo-typography-rules` | leo-visual | library (visual foundations) |
| `leo-web-design-rules` | leo-visual | library (web design) |
| `leo-slide-design-rules` | leo-visual | library (slide design) |
| `leo-visual-critique-review` | leo-visual | library (visual review) |
| `leo-repo-visual-init-design-context` | leo-visual | library (DESIGN.md init) |
| `leo-init-product` (alias command) | leo-admin | leo-ux-researcher |
| `leo-init-design` (alias command) | leo-admin | library (DESIGN.md init) |
| `leo-agentic-manager-product-design-user-journey-flow-design` | leo-product | leo-ui-designer |
| `leo-agentic-manager-product-design-ux-rules` | leo-product | leo-ui-designer |
| `leo-agentic-manager-product-design-reviewer-critique-review` | leo-product | leo-ui-designer-reviewer |
| `leo-product-eng-coder-spec-driven` | leo-engineering | leo-eng |
| `leo-product-eng-ddd-cqrs-backend` | leo-engineering | leo-eng |
| `leo-product-eng-serverless-backend` | leo-engineering | leo-eng |
| `leo-product-eng-frontend-api-layer` | leo-engineering | leo-eng |
| `leo-product-eng-react-component-rules` | leo-engineering | leo-eng |
| `leo-product-eng-frontend-craft-rules` | leo-engineering | leo-eng |
| `leo-product-eng-app-routing-rules` | leo-engineering | leo-eng |
| `leo-product-eng-typescript-rules` | leo-engineering | leo-eng |
| `leo-product-eng-zod-schema-rules` | leo-engineering | leo-eng |
| `leo-product-eng-coding-principles` | leo-engineering | leo-eng |
| `leo-product-eng-scaffold-backend-module` | leo-engineering | leo-eng |
| `leo-product-eng-extract-components` | leo-engineering | leo-eng |
| `leo-satellite-app-linking` | leo-product | leo-eng |
| `leo-ci-failure-fixing` | leo-product | leo-eng |
| `leo-preflight-checks` | leo-product | leo-eng |
| `leo-pr-hygiene-gate` | leo-product | leo-eng |
| `leo-product-eng-reviewer-convention-audit` | leo-engineering | leo-eng-reviewer |
| `leo-product-eng-reviewer-frontend-load-speed` | leo-engineering | leo-eng-reviewer |
| `leo-debug-bug-fix-verification` | leo-qa | QA |
| `leo-test-architecture-rules` | leo-qa | QA |
| `leo-test-suite-audit` | leo-qa | QA |
| `leo-sign-off` | leo-qa | QA |
| `leo-pre-launch-sweep` | leo-qa | QA |
| `leo-journey-walk` | leo-qa | QA |
| `leo-product-eng-security-rules` | leo-engineering | leo-eng |
| `leo-security-pre-launch-sweep` | leo-security | Security |
| `leo-security-sign-off` | leo-security | Security |
| `leo-analytics-tracking-audit` | leo-dev-ex | DevEx |
| `leo-agentic-platform-hotfix` | leo-prod-ops | Product Ops |
| `leo-nonprod-error-triage` | leo-prod-ops | Product Ops |
| `leo-prod-error-triage` | leo-prod-ops | Product Ops |
| `leo-prod-error-resolution` | leo-prod-ops | Product Ops |
| `leo-repo-prod-ops-triage-dependabot` | leo-prod-ops | Product Ops |
| `leo-repo-prod-ops-triage-inbox` | leo-prod-ops | Product Ops |
| `leo-repo-prod-ops-triage-pr-comments` | leo-prod-ops | Product Ops |
| `leo-write-support-articles` | leo-prod-ops | Product Ops |
| `leo-agentic-platform-ship` | leo-platform | platform |
| `leo-preferences` | leo-admin | Personal |
| `leo-admin-dependencies` | leo-admin | Dependencies |
| `leo-manager-entry-dependencies` | leo-manager-entry | Dependencies |
| `leo-shared-dependencies` | leo-shared | Dependencies |
| `leo-comms-dependencies` | leo-comms | Dependencies |
| `leo-handoff` | leo-comms | Communication |
| `leo-write-team-messages` | leo-comms | Communication |
| `leo-create-slides-artifact` | leo-comms | Communication |
| `leo-decision-artifact` | leo-comms | Communication |
| `leo-dev-ex-dependencies` | leo-dev-ex | Dependencies |
| `leo-port-tracker` | leo-manager-entry | Adapters |
| `leo-port-support-inbox` | leo-manager-entry | Adapters |
| `leo-port-error-monitor` | leo-manager-entry | Adapters |
| `leo-port-library-docs` | leo-manager-entry | Adapters |
| `leo-repo-adapters-airtable` | leo-repo-adapters | Adapters |
| `leo-repo-adapters-intercom` | leo-repo-adapters | Adapters |
| `leo-repo-adapters-launchdarkly` | leo-repo-adapters | Adapters |
| `leo-repo-adapters-linear` | leo-repo-adapters | Adapters |
| `leo-repo-adapters-sentry` | leo-repo-adapters | Adapters |
| `leo-repo-adapters-slack` | leo-repo-adapters | Adapters |
| `leo-agentic-librarian-dependencies` | leo-librarian | Dependencies |
| `leo-platform-dependencies` | leo-platform | Dependencies |
| `leo-repo-prod-ops-dependencies` | leo-prod-ops | Dependencies |
| `leo-product-dependencies` | leo-product | Dependencies |
| `leo-qa-dependencies` | leo-qa | Dependencies |
| `leo-security-dependencies` | leo-security | Dependencies |
| `leo-shared-dependencies` | leo-shared | Dependencies |
| `leo-manager-entry-dependencies` | leo-manager-entry | Dependencies |
| `leo-manager-entry` | leo-manager-entry | Registry |
| `leo-impersonate-role` | leo-shared | Soft skills |
| `leo-merge-gate` | leo-platform | platform |
| `leo-agentic-platform-promote` | leo-platform | platform |
| `leo-git-flow-release` | leo-platform | platform |
| `leo-agentic-platform-backport` | leo-platform | platform |
| `leo-agentic-platform-retarget-branch` | leo-platform | platform |
| `leo-persisted-schema-migration` | leo-platform | platform |
| `leo-sst-stage-ops` | leo-platform | platform |
| `leo-repo-dev-ex-add-skills-to-organization` | leo-dev-ex | DevEx |
| `leo-cut-text` | leo-dev-ex | DevEx |
| `leo-add-skills-to-organization` (alias command) | leo-admin | DevEx |
| `leo-add-rule` (alias command) | leo-admin | DevEx |
| `leo-repo-dev-ex-find-enforcement-opportunities` | leo-dev-ex | DevEx |
| `leo-monorepo-health-check` | leo-dev-ex | DevEx |
| `leo-repo-declutter-cleanup` | leo-dev-ex | DevEx |
| `leo-repo-dev-ex-session-prompt-audit` | leo-dev-ex | DevEx |
| `leo-routing` | leo-shared | Soft skills |
| `leo-manager-entry-manager-onboard` | leo-comms | Soft skills |
| `leo-agent-behavior-rules` | leo-shared | Soft skills |
| `leo-shared-engineer-roles` | leo-shared | Soft skills |
| `leo-port-analytics` | leo-repo-ports | Registry |
| `leo-port-vocabulary` | leo-repo-ports | Registry |
| `leo-use-case-refresh-ui` | leo-repo-use-cases | Tech Lead / EM |
| `leo-use-case-bugfix` | leo-repo-use-cases | Tech Lead / EM |
| `leo-use-case-create-feature` | leo-repo-use-cases | Tech Lead / EM |
| `leo-use-case-refactor` | leo-repo-use-cases | Tech Lead / EM |
| `leo-use-case-write-docs` | leo-repo-use-cases | Tech Lead / EM |
| `leo-use-case-add-content` | leo-repo-use-cases | Tech Lead / EM |
| `leo-use-case-docs-consistency-audit` | leo-repo-use-cases | Tech Lead / EM |
| `leo-use-case-umbrella-pr-ship` | leo-repo-use-cases | Tech Lead / EM |
| `leo-use-case-designer-quality-review` | leo-repo-use-cases | Tech Lead / EM |
| `leo-adapters-airtable` | leo-manager-entry | Adapter |
| `leo-adapters-intercom` | leo-manager-entry | Adapter |
| `leo-adapters-launchdarkly` | leo-manager-entry | Adapter |
| `leo-adapters-linear` | leo-manager-entry | Adapter |
| `leo-adapters-sentry` | leo-manager-entry | Adapter |
| `leo-adapters-slack` | leo-manager-entry | Adapter |
| `leo-adapters-posthog` | leo-manager-entry | Adapter |
| `leo-adapters-vocabulary` | leo-manager-entry | Adapter |
| `leo-repo-adapters-vocabulary` | leo-repo-adapters | Registry |
| `leo-shared-superpowers-stand-ins` | leo-shared | Soft skills |
| `leo-dev-servers` | leo-shared | Soft skills |
| `leo-feature-map` | leo-shared | Soft skills |
| `leo-dev-ex-skill-policy-exec-refactor` | leo-dev-ex | DevEx (meta) |
| `leo-command-to-skill-alias` | leo-dev-ex | DevEx (meta) |
| `leo-agentic-librarian-curate-wiki` | leo-agentic-librarian | Librarian (wiki curation) |
| `leo-rebuild-wiki` | leo-agentic-librarian | Librarian (wiki rebuild) |
| `leo-wiki-guidelines` | leo-agentic-librarian | Librarian (wiki guidelines) |
| `leo-assign-issue` | leo-comms | Tech Lead / EM |
| `leo-docs-governance` | leo-agentic-librarian | Librarian (docs governance) |
||| `leo-product-flow-coordination` | leo-product | Product flow coordination |
|| `leo-copy-building` | leo-copywriter | Personal copy |
|| `leo-copy-reviewing` | leo-copywriter | Personal copy |
||| `leo-visual-design` | leo-agentic-visual-designer | leo-visual-designer-builder / leo-visual-designer-reviewer |
||| `leo-eng-agent-soul` | leo-agentic-manager-product | leo-eng |
||| `leo-eng-reviewer-agent-soul` | leo-agentic-manager-product | leo-eng-reviewer |
||| `leo-pm-reviewer-agent-soul` | leo-agentic-manager-product | leo-pm-reviewer |
||| `leo-ui-designer-agent-soul` | leo-agentic-manager-product | leo-ui-designer |
||| `leo-prototype-builder-agent-soul` | leo-agentic-manager-product | leo-ui-designer |
||| `leo-prototype-reviewer-agent-soul` | leo-agentic-manager-product | leo-ui-designer |
||| `leo-ui-designer-reviewer-agent-soul` | leo-agentic-manager-product | leo-ui-designer-reviewer |
||| `leo-qa-agent-soul` | leo-agentic-qa | QA |
||| `leo-security-agent-soul` | leo-agentic-security | Security |
||| `leo-visual-designer-visual-design-builder-agent-soul` | leo-agentic-visual-designer | leo-visual-designer-builder |
||| `leo-visual-designer-visual-design-reviewer-agent-soul` | leo-agentic-visual-designer | leo-visual-designer-reviewer |
||| `leo-copywriter-builder-agent-soul` | leo-agentic-copywriter | Personal copy |
||| `leo-copywriter-reviewer-agent-soul` | leo-agentic-copywriter | Personal copy |
||| `leo-librarian-builder-agent-soul` | leo-agentic-librarian | Librarian |
||| `leo-librarian-reviewer-agent-soul` | leo-agentic-librarian | Librarian |
||| `leo-platform-agent-soul` | leo-agentic-platform | platform |

Every command in `plugins/leo-repo-administration/commands/` is a thin alias of a skill, except `auq`, a standalone command that calls `ask-user` on the pending decision ("auq" means ask-user). `leo-triage-sentry-nonprod` and `leo-triage-sentry-prod` alias `leo-nonprod-error-triage` and `leo-prod-error-triage`, `leo-add-skills-to-organization` and `leo-add-rule` alias `leo-repo-dev-ex-add-skills-to-organization` (the latter its add-one-rule mode). `leo-init-product` and `leo-init-design` alias `leo-product-ux-research-init-product-context` and `leo-repo-visual-init-design-context`. `leo-triage-inbox` and `leo-triage-pr-comments` alias `leo-repo-prod-ops-triage-inbox` and `leo-repo-prod-ops-triage-pr-comments`. `leo-whats-next` aliases `leo-whats-next` ("what is next"); `pb` aliases `leo-whats-next` (the progress bar). Commands that share their skill's name: `leo-curate-wiki`, `leo-hotfix`, `leo-ship`, `leo-promote`, `leo-backport`, `leo-retarget-branch`, `leo-create-tracker-issue`, `leo-extract-components`, `leo-scaffold-backend-module`, `leo-session-prompt-audit`, `leo-triage-dependabot`, `leo-find-enforcement-opportunities`.

## Skill notes

- **Vocabulary:** `leo-port-vocabulary` (every concept a skill may name, its vocabulary key, and the stop-ask-save protocol for an undefined key).
- **Language and schemas:** `leo-product-eng-typescript-rules`, `leo-product-eng-zod-schema-rules`.
- **Frontend:** `leo-product-eng-react-component-rules`, `leo-product-eng-frontend-api-layer`, `leo-product-eng-storybook-rules`, `leo-agentic-manager-product-design-ui-copy-rules`, `leo-product-eng-app-routing-rules`, `leo-agentic-manager-product-design-ux-rules`, `leo-product-eng-reviewer-frontend-load-speed` (leo-eng-reviewer), `leo-test-architecture-rules` (QA).
- **Backend:** `leo-product-eng-ddd-cqrs-backend`, `leo-product-eng-serverless-backend`.
- **Context and CI:** `leo-agent-behavior-rules` (weigh per-session token cost; also scheduled, headless and cloud-run work), `leo-ci-failure-fixing` (parallel CI diagnose-and-fix).
- **Git flow by repo roles:** `leo-preflight-checks` (report-only checks before a ticket), `leo-agentic-platform-hotfix`, `leo-agentic-platform-backport` (merges the base into the integration branch); they read the base, integration and release branches and the tool keys from the repo's vocabulary (concepts in `leo-port-vocabulary`).
- **Generalized:** `leo-agentic-platform-ship` (ship a PR end to end by repo roles), `leo-prod-error-triage`, `leo-nonprod-error-triage`, `leo-repo-prod-ops-triage-dependabot`, `leo-analytics-tracking-audit`, `leo-product-ux-research-idea-to-prd`, `leo-product-ux-research-prd-to-tracker-work`, `leo-write-support-articles`, `leo-test-suite-audit`, `leo-persisted-schema-migration` (also PR split and release sequencing), `leo-sst-stage-ops` (CloudFormation export removal, secret fixes, full stage wipe); each reads its tools and paths from the repo's vocabulary keys.
- **New apps:** `leo-satellite-app-linking`.
- **Shell and environment:** `plugins/leo-repo-guard/hooks/guards/` (`leo-guard-prod-curl-pkill.sh`, `leo-guard-aws-stripe-destructive.sh`, `leo-guard-lockfiles.sh`, `leo-guard-worktree-rm.sh`, `leo-guard-test-invocation.sh`).
- **Working style:** `leo-product-eng-coding-principles`, `leo-debug-bug-fix-verification` (QA), `leo-agent-behavior-rules`, `leo-monorepo-health-check` (dev-ex), `leo-shared-engineer-roles`.
- **Session:** capture learnings (see `leo-agent-behavior-rules` for session reflection).
- **Feature work:** `leo-agentic-manager-product-design-ui-prototype-design` (after `leo-product-ux-research-idea-to-prd`, before `leo-product-ux-research-prd-to-tracker-work`).
- **Orchestration and review:** `leo-routing` (long-form steps of the orchestrator agent), `leo-repo-dev-ex-add-skills-to-organization` (the knowledge-entry skill: place skills, fold corpora, extract external packages, add one rule).
- **Test corpus and strategy:** `leo-test-suite-audit` (QA; strategy, layer placement, corpus and import-time modes; also e2e spec drift after merges).
- **Setup:** `scripts/setup/leo-setup.py` (vocabulary keys, prerequisites and plugins; a tool, not a plugin skill).
- **Superpowers fallback:** `leo-shared-superpowers-stand-ins` (coverage map and stand-ins when `superpowers` is absent).
- **Coders:** `leo-product-eng-coder-spec-driven` (research, scope, test-first, verify and report rules shared by every coder agent).
- **Craft rules (vendored from the emil-* skills, Emil Kowalski's design-engineering practice):** `leo-product-eng-frontend-craft-rules` (performance, forms, touch and keyboard, mobile-web, AI-code cleanup, UI review standards), `leo-foundations-rules` (hierarchy, spacing, states, surfaces, polish), `leo-color-rules`, `leo-typography-rules`, `leo-pre-launch-sweep` (QA). Merged into existing skills as references: component API into `leo-product-eng-react-component-rules`, animation guide into `leo-agentic-manager-product-design-ui-motion-rules`, unslop-writing into `leo-agentic-manager-product-design-ui-copy-rules`, live variant picker into `leo-agentic-manager-product-design-ui-prototype-design`, unslop-design into `leo-agentic-manager-product-design-reviewer-critique-review`.
- **Design references:** `leo-agentic-manager-product-design-ui-prototype-design` carries the Mobbin and Refero reference search and the reference-first method in its references.
- **Wiki curation:** `leo-agentic-librarian-curate-wiki` (propose and approve wiki updates from raw sources, user-invoked) reads the repo's `Wiki ...` keys via its alias command `leo-curate-wiki`; governed by `leo-docs-governance` which enforces that all docs live in `docs/raw_sources/` first.
- **Ported from `~/.claude`:** `leo-product-eng-extract-components` (extract, set up and audit a component library; long detail in references); the `leo-manager-entry-manager-onboard` skill (in `leo-comms`) layers a personal entry shell on a repo's own one.
- **Typed skills and utilities:** `leo-handoff` (note for a teammate taking over), `leo-pr-hygiene-gate` (pre-PR hygiene gate and PR body lint), `leo-persisted-schema-migration` (platform; when a change must split into separate PRs), `leo-sst-stage-ops` (missing or unbound secret), `leo-repo-declutter-cleanup` (dev-ex; delete landed branches and worktrees); the long steps live in each skill's `references/`.
- **Design motion and method:** `leo-agentic-manager-product-design-ui-motion-rules` (animation decisions, easing, springs, gestures, performance, reduced motion).
- **Generalized from repo rules:** `leo-product-eng-reviewer-frontend-load-speed` (perceived speed), `leo-product-eng-react-component-rules` → `references/loading-states.md`, `leo-test-architecture-rules` → `references/test-value.md`.
- **Stack skills from repo style guides:** `leo-product-eng-app-routing-rules` (code-based routes, layout guards, typed navigation, the link wrapper); the `Formatter settings` key is in `leo-port-vocabulary`.
- **Personal copy:** `leo-copy-building` (drafts personal-site copy and work notes from a brief and claim ledger; only ledger claims may appear) and `leo-copy-reviewing` (hard copy review; one engine, one reference per content type). Builder/reviewer split: the reviewer runs in a fresh context, max two rounds. The `leo-copywriter` plugin is housed in this repo for now and is intended to move to its own repository later.
- **Moved out:** the resume/cover-letter skills live in the separate `leo-personal-life-plugin` repository.

## Skills by phase

The skill folders are flat (`skills/<name>/`); each skill's spec-driven development phase is listed here.

- **0-core:** `leo-create-slides-artifact`, `leo-handoff`, `leo-shared-superpowers-stand-ins`, `leo-write-team-messages`, `leo-port-vocabulary`, `leo-repo-adapters-vocabulary`, `leo-whats-next`, `leo-main`, `leo-auq`, `leo-manager-entry-agent-soul`, `leo-repo-shared-pb`, `leo-composition-root`
- **1-specify:** `leo-product-ux-research-idea-to-prd`, `leo-agentic-manager-product-design-ui-prototype-design`, `leo-write-support-articles`, `leo-agentic-manager-product-design-ux-rules`
- **2-plan:** `leo-product-ux-research-create-tracker-issue`, `leo-product-eng-coding-principles`, `leo-product-ux-research-prd-to-tracker-work`, `leo-prod-error-triage`, `leo-nonprod-error-triage`, `leo-preflight-checks`, `leo-persisted-schema-migration` (platform)
- **3-implement:** `leo-product-eng-serverless-backend`, `leo-product-eng-coder-spec-driven`, `leo-product-eng-ddd-cqrs-backend`, `leo-agentic-manager-product-design-ui-motion-rules`, `leo-product-eng-reviewer-frontend-load-speed`, `leo-product-eng-scaffold-backend-module`, `leo-product-eng-react-component-rules`, `leo-product-eng-frontend-api-layer`, `leo-product-eng-app-routing-rules`, `leo-product-eng-storybook-rules`, `leo-product-eng-typescript-rules`, `leo-product-eng-zod-schema-rules`
- **4-verify:** `leo-product-eng-reviewer-convention-audit` (leo-eng-reviewer), `leo-debug-bug-fix-verification` (QA), `leo-agentic-manager-product-design-reviewer-critique-review` (leo-ui-designer-reviewer), `leo-pr-hygiene-gate`, `leo-test-architecture-rules` (QA) `leo-pre-launch-sweep` (QA; whole-app ship check before a launch), `leo-product-eng-frontend-craft-rules` (leo-eng-reviewer; UI diff standards).
- **5-ship:** `leo-git-flow-release` (platform), `leo-agentic-platform-backport` (platform), `leo-agentic-platform-retarget-branch` (platform); `leo-agentic-platform-ship`, `leo-agentic-platform-promote` (platform — release manager); `leo-sign-off` (QA — independent sign-off before ship)
- **6-maintain:** `leo-agentic-librarian-curate-wiki`, `leo-agentic-platform-hotfix` (prod-ops); `leo-ci-failure-fixing`, `leo-sst-stage-ops` (platform)
- **7-analysis:** `leo-product-eng-extract-components`, `leo-repo-declutter-cleanup` (dev-ex), `leo-monorepo-health-check` (dev-ex), `leo-test-suite-audit`, `leo-analytics-tracking-audit`, `leo-docs-governance` (librarian)
- **8-agent-improvement:** `leo-repo-dev-ex-add-skills-to-organization` (dev-ex), `leo-agent-behavior-rules`, `leo-repo-dev-ex-session-prompt-audit` (dev-ex), `leo-repo-dev-ex-find-enforcement-opportunities` (dev-ex)

## Deleted plugins

`leo-orchestrator-review`, `leo-orchestrator-plan` (replaced by `leo-manager-entry`), `leo-product-code`, `leo-product-ideate` and `leo-product-design-ui` are deleted; their skills moved to `leo-manager-entry`, `leo-product` and `leo-shared` per the mapping above. See `docs/raw_sources/plugin-reorganization-plan.md`.
