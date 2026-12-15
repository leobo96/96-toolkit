# Skills and agents

Agents (preloaded skills per agent are in each plugin's `agents/` folder): `leo-agentic-manager-entry` (`plugins/leo-agentic-manager-entry/agents/leo-agentic-manager-entry.md`, org-wide Tech Lead / EM orchestrator); `leo-ux-researcher`, `leo-pm-reviewer`, `leo-ui-designer`, `leo-ui-designer-reviewer`, `leo-eng`, `leo-eng-reviewer` (`plugins/leo-agentic-manager-product/agents/` — product team; `leo-agentic-manager-entry` dispatches each product role directly); `leo-platform` (`plugins/leo-agentic-platform/agents/leo-platform.md`, release manager / DevOps); `leo-dev-ex` and `leo-dev-ex-reviewer` (`plugins/leo-repo-dev-ex/agents/`, DevEx and its reviewer sidecar).

## Skill → plugin → role mapping

| Skill | Plugin | Role |
|---|---|---|
| `leo-agentic-manager-product-product-ux-research-idea-to-prd` | leo-product | leo-ux-researcher |
| `leo-agentic-manager-product-product-ux-research-init-product-context` | leo-product | leo-ux-researcher |
| `leo-agentic-manager-product-product-ux-research-prd-to-tracker-work` | leo-product | leo-ux-researcher |
| `leo-agentic-manager-product-product-ux-research-create-tracker-issue` | leo-product | leo-ux-researcher |
| `leo-agentic-manager-product-product-ux-research-reviewer` | leo-product | leo-ux-researcher |
| `leo-agentic-manager-product-product-ux-research-email-practices` | leo-product | leo-ui-designer |
| `leo-agentic-manager-product-eng-auth` | leo-product | leo-eng |
| `leo-agentic-manager-product-eng-email` | leo-product | leo-eng |
| `leo-agentic-manager-product-product-ux-research-plg` | leo-product | leo-ux-researcher |
| `leo-agentic-manager-product-product-ux-research-site-ui-refresh` | leo-product | leo-ux-researcher |
| `leo-ux-researcher` | leo-product | leo-ux-researcher |
| `leo-agentic-manager-product-design-canvas-spec` | leo-product | leo-ui-designer |
| `leo-agentic-manager-product-design-ui-motion-rules` | leo-product | leo-ui-designer |
| `leo-agentic-manager-product-design-ui-prototype-design` | leo-product | leo-ui-designer |
| `leo-repo-visual-foundations-rules` | leo-visual | library (visual foundations) |
| `leo-repo-visual-color-rules` | leo-visual | library (visual foundations) |
| `leo-repo-visual-typography-rules` | leo-visual | library (visual foundations) |
| `leo-repo-visual-web-design-rules` | leo-visual | library (web design) |
| `leo-repo-visual-slide-design-rules` | leo-visual | library (slide design) |
| `leo-repo-visual-reviewer-critique-review` | leo-visual | library (visual review) |
| `leo-repo-visual-init-design-context` | leo-visual | library (DESIGN.md init) |
| `leo-init-product` (alias command) | leo-admin | leo-ux-researcher |
| `leo-init-design` (alias command) | leo-admin | library (DESIGN.md init) |
| `leo-agentic-manager-product-design-user-journey-flow-design` | leo-product | leo-ui-designer |
| `leo-agentic-manager-product-design-ux-rules` | leo-product | leo-ui-designer |
| `leo-agentic-manager-product-design-reviewer-critique-review` | leo-product | leo-ui-designer-reviewer |
| `leo-agentic-manager-product-eng-coder-spec-driven` | leo-product | leo-eng |
| `leo-agentic-manager-product-eng-ddd-cqrs-backend` | leo-product | leo-eng |
| `leo-agentic-manager-product-eng-serverless-backend` | leo-product | leo-eng |
| `leo-agentic-manager-product-eng-frontend-api-layer` | leo-product | leo-eng |
| `leo-agentic-manager-product-eng-react-component-rules` | leo-product | leo-eng |
| `leo-agentic-manager-product-eng-frontend-craft-rules` | leo-product | leo-eng |
| `leo-agentic-manager-product-eng-app-routing-rules` | leo-product | leo-eng |
| `leo-agentic-manager-product-eng-typescript-rules` | leo-product | leo-eng |
| `leo-agentic-manager-product-eng-zod-schema-rules` | leo-product | leo-eng |
| `leo-agentic-manager-product-eng-coding-principles` | leo-product | leo-eng |
| `leo-product-eng-scaffold-backend-module` | leo-product | leo-eng |
| `leo-agentic-manager-product-eng-extract-components` | leo-product | leo-eng |
| `leo-agentic-platform-satellite-app-linking` | leo-product | leo-eng |
| `leo-agentic-qa-ci-failure-fixer` | leo-product | leo-eng |
| `leo-agentic-platform-preflight-checks` | leo-product | leo-eng |
| `leo-agentic-platform-pr-hygiene-gate` | leo-product | leo-eng |
| `leo-agentic-manager-product-eng-reviewer-convention-audit` | leo-product | leo-eng-reviewer |
| `leo-agentic-manager-product-eng-reviewer-frontend-load-speed` | leo-product | leo-eng-reviewer |
| `leo-agentic-qa-debug-bug-fix-verification` | leo-qa | QA |
| `leo-agentic-qa-test-architecture-rules` | leo-qa | QA |
| `leo-agentic-qa-test-suite-audit` | leo-qa | QA |
| `leo-agentic-qa-sign-off` | leo-qa | QA |
| `leo-agentic-qa-pre-launch-sweep` | leo-qa | QA |
| `leo-agentic-qa-journey-walk` | leo-qa | QA |
| `leo-agentic-manager-product-eng-security-rules` | leo-product | leo-eng |
| `leo-agentic-security-pre-launch-sweep` | leo-security | Security |
| `leo-agentic-security-sign-off` | leo-security | Security |
| `leo-repo-dev-ex-analytics-tracking-audit` | leo-dev-ex | DevEx |
| `leo-agentic-platform-hotfix` | leo-prod-ops | Product Ops |
| `leo-repo-prod-ops-nonprod-error-triage` | leo-prod-ops | Product Ops |
| `leo-repo-prod-ops-prod-error-triage` | leo-prod-ops | Product Ops |
| `leo-repo-prod-ops-triage-dependabot` | leo-prod-ops | Product Ops |
| `leo-repo-prod-ops-triage-inbox` | leo-prod-ops | Product Ops |
| `leo-repo-prod-ops-triage-pr-comments` | leo-prod-ops | Product Ops |
| `leo-repo-prod-ops-write-support-articles` | leo-prod-ops | Product Ops |
| `leo-agentic-platform-ship` | leo-platform | platform |
| `leo-repo-admin-preferences` | leo-admin | Personal |
| `leo-admin-dependencies` | leo-admin | Dependencies |
| `leo-agentic-manager-entry-dependencies` | leo-agentic-manager-entry | Dependencies |
| `leo-shared-dependencies` | leo-shared | Dependencies |
| `leo-comms-dependencies` | leo-comms | Dependencies |
| `leo-repo-shared-handoff` | leo-comms | Communication |
| `leo-repo-shared-write-team-messages` | leo-comms | Communication |
| `leo-repo-shared-create-slides-artifact` | leo-comms | Communication |
| `leo-repo-shared-decision-artifact` | leo-comms | Communication |
| `leo-dev-ex-dependencies` | leo-dev-ex | Dependencies |
| `leo-agentic-manager-entry-port-tracker` | leo-agentic-manager-entry | Adapters |
| `leo-agentic-manager-entry-port-support-inbox` | leo-agentic-manager-entry | Adapters |
| `leo-agentic-manager-entry-port-error-monitor` | leo-agentic-manager-entry | Adapters |
| `leo-agentic-manager-entry-port-library-docs` | leo-agentic-manager-entry | Adapters |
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
| `leo-agentic-manager-entry-dependencies` | leo-agentic-manager-entry | Dependencies |
| `leo-agentic-manager-entry` | leo-agentic-manager-entry | Registry |
| `leo-repo-management-impersonate-role` | leo-shared | Soft skills |
| `leo-agentic-platform-merge-gate` | leo-platform | platform |
| `leo-agentic-platform-promote` | leo-platform | platform |
| `leo-agentic-platform-git-flow-release` | leo-platform | platform |
| `leo-agentic-platform-backport` | leo-platform | platform |
| `leo-agentic-platform-retarget-branch` | leo-platform | platform |
| `leo-agentic-platform-persisted-schema-migration` | leo-platform | platform |
| `leo-agentic-platform-sst-stage-ops` | leo-platform | platform |
| `leo-repo-dev-ex-add-skills-to-organization` | leo-dev-ex | DevEx |
| `leo-repo-dev-ex-cut-text` | leo-dev-ex | DevEx |
| `leo-add-skills-to-organization` (alias command) | leo-admin | DevEx |
| `leo-add-rule` (alias command) | leo-admin | DevEx |
| `leo-repo-dev-ex-find-enforcement-opportunities` | leo-dev-ex | DevEx |
| `leo-repo-dev-ex-monorepo-health-check` | leo-dev-ex | DevEx |
| `leo-repo-dev-ex-repo-declutter-cleanup` | leo-dev-ex | DevEx |
| `leo-repo-dev-ex-session-prompt-audit` | leo-dev-ex | DevEx |
| `leo-repo-management-routing` | leo-shared | Soft skills |
| `leo-agentic-manager-entry-manager-onboard` | leo-comms | Soft skills |
| `leo-repo-management-agent-behavior-rules` | leo-shared | Soft skills |
| `leo-shared-engineer-roles` | leo-shared | Soft skills |
| `leo-agentic-manager-entry-port-analytics` | leo-template-agentic-manager-entry | Registry |
| `leo-agentic-manager-entry-port-vocabulary` | leo-template-agentic-manager-entry | Registry |
| `leo-agentic-manager-entry-use-case-refresh-ui` | leo-template-agentic-manager-entry | Tech Lead / EM |
| `leo-agentic-manager-entry-use-case-bugfix` | leo-template-agentic-manager-entry | Tech Lead / EM |
| `leo-agentic-manager-entry-use-case-create-feature` | leo-template-agentic-manager-entry | Tech Lead / EM |
| `leo-agentic-manager-entry-use-case-refactor` | leo-template-agentic-manager-entry | Tech Lead / EM |
| `leo-agentic-manager-entry-use-case-write-docs` | leo-template-agentic-manager-entry | Tech Lead / EM |
| `leo-agentic-manager-entry-use-case-add-content` | leo-template-agentic-manager-entry | Tech Lead / EM |
| `leo-agentic-manager-entry-use-case-docs-consistency-audit` | leo-template-agentic-manager-entry | Tech Lead / EM |
| `leo-agentic-manager-entry-use-case-umbrella-pr-ship` | leo-template-agentic-manager-entry | Tech Lead / EM |
| `leo-agentic-manager-entry-use-case-designer-quality-review` | leo-template-agentic-manager-entry | Tech Lead / EM |
| `leo-agentic-manager-entry-adapters-airtable` | leo-agentic-manager-entry | Adapter |
| `leo-agentic-manager-entry-adapters-intercom` | leo-agentic-manager-entry | Adapter |
| `leo-agentic-manager-entry-adapters-launchdarkly` | leo-agentic-manager-entry | Adapter |
| `leo-agentic-manager-entry-adapters-linear` | leo-agentic-manager-entry | Adapter |
| `leo-agentic-manager-entry-adapters-sentry` | leo-agentic-manager-entry | Adapter |
| `leo-agentic-manager-entry-adapters-slack` | leo-agentic-manager-entry | Adapter |
| `leo-agentic-manager-entry-adapters-posthog` | leo-agentic-manager-entry | Adapter |
| `leo-agentic-manager-entry-adapters-vocabulary` | leo-agentic-manager-entry | Adapter |
| `leo-repo-adapters-vocabulary` | leo-repo-adapters | Registry |
| `leo-shared-superpowers-stand-ins` | leo-shared | Soft skills |
| `leo-repo-shared-dev-servers` | leo-shared | Soft skills |
| `leo-repo-shared-feature-map` | leo-shared | Soft skills |
| `leo-dev-ex-skill-policy-exec-refactor` | leo-dev-ex | DevEx (meta) |
| `leo-repo-dev-ex-command-to-skill-alias` | leo-dev-ex | DevEx (meta) |
| `leo-agentic-librarian-curate-wiki` | leo-agentic-librarian | Librarian (wiki curation) |
| `leo-agentic-librarian-rebuild-wiki` | leo-agentic-librarian | Librarian (wiki rebuild) |
| `leo-agentic-librarian-wiki-guidelines` | leo-agentic-librarian | Librarian (wiki guidelines) |
| `leo-repo-management-assign-issue` | leo-comms | Tech Lead / EM |
| `leo-agentic-librarian-docs-governance` | leo-agentic-librarian | Librarian (docs governance) |
||| `leo-agentic-manager-product-flow-coordination` | leo-agentic-manager-product | Product flow coordination |
|| `leo-agentic-copywriter-copy-builder` | leo-copywriter | Personal copy |
|| `leo-agentic-copywriter-copy-reviewer` | leo-copywriter | Personal copy |
||| `leo-agentic-visual-designer-visual-design` | leo-agentic-visual-designer | leo-visual-designer-builder / leo-visual-designer-reviewer |
||| `leo-eng-agent-soul` | leo-agentic-manager-product | leo-eng |
||| `leo-eng-reviewer-agent-soul` | leo-agentic-manager-product | leo-eng-reviewer |
||| `leo-pm-reviewer-agent-soul` | leo-agentic-manager-product | leo-pm-reviewer |
||| `leo-ui-designer-agent-soul` | leo-agentic-manager-product | leo-ui-designer |
||| `leo-ui-designer-prototype-builder-agent-soul` | leo-agentic-manager-product | leo-ui-designer |
||| `leo-ui-designer-prototype-reviewer-agent-soul` | leo-agentic-manager-product | leo-ui-designer |
||| `leo-ui-designer-reviewer-agent-soul` | leo-agentic-manager-product | leo-ui-designer-reviewer |
||| `leo-qa-agent-soul` | leo-agentic-qa | QA |
||| `leo-security-agent-soul` | leo-agentic-security | Security |
||| `leo-agentic-visual-designer-visual-design-builder-agent-soul` | leo-agentic-visual-designer | leo-visual-designer-builder |
||| `leo-agentic-visual-designer-visual-design-reviewer-agent-soul` | leo-agentic-visual-designer | leo-visual-designer-reviewer |
||| `leo-copywriter-builder-agent-soul` | leo-agentic-copywriter | Personal copy |
||| `leo-copywriter-reviewer-agent-soul` | leo-agentic-copywriter | Personal copy |
||| `leo-agentic-librarian-builder-agent-soul` | leo-agentic-librarian | Librarian |
||| `leo-agentic-librarian-reviewer-agent-soul` | leo-agentic-librarian | Librarian |
||| `leo-platform-agent-soul` | leo-agentic-platform | platform |

Every command in `plugins/leo-repo-admin/commands/` is a thin alias of a skill, except `auq`, a standalone command that calls `ask-user` on the pending decision ("auq" means ask-user). `leo-triage-sentry-nonprod` and `leo-triage-sentry-prod` alias `leo-repo-prod-ops-nonprod-error-triage` and `leo-repo-prod-ops-prod-error-triage`, `leo-add-skills-to-organization` and `leo-add-rule` alias `leo-repo-dev-ex-add-skills-to-organization` (the latter its add-one-rule mode). `leo-init-product` and `leo-init-design` alias `leo-agentic-manager-product-product-ux-research-init-product-context` and `leo-repo-visual-init-design-context`. `leo-triage-inbox` and `leo-triage-pr-comments` alias `leo-repo-prod-ops-triage-inbox` and `leo-repo-prod-ops-triage-pr-comments`. `leo-whats-next` aliases `leo-repo-shared-whats-next` ("what is next"); `pb` aliases `leo-repo-shared-pb` (the progress bar). Commands that share their skill's name: `leo-curate-wiki`, `leo-hotfix`, `leo-ship`, `leo-promote`, `leo-backport`, `leo-retarget-branch`, `leo-create-tracker-issue`, `leo-extract-components`, `leo-scaffold-backend-module`, `leo-session-prompt-audit`, `leo-triage-dependabot`, `leo-find-enforcement-opportunities`.

## Skill notes

- **Vocabulary:** `leo-agentic-manager-entry-port-vocabulary` (every concept a skill may name, its vocabulary key, and the stop-ask-save protocol for an undefined key).
- **Language and schemas:** `leo-agentic-manager-product-eng-typescript-rules`, `leo-agentic-manager-product-eng-zod-schema-rules`.
- **Frontend:** `leo-agentic-manager-product-eng-react-component-rules`, `leo-agentic-manager-product-eng-frontend-api-layer`, `leo-agentic-manager-product-eng-storybook-rules`, `leo-agentic-manager-product-design-ui-copy-rules`, `leo-agentic-manager-product-eng-app-routing-rules`, `leo-agentic-manager-product-design-ux-rules`, `leo-agentic-manager-product-eng-reviewer-frontend-load-speed` (leo-eng-reviewer), `leo-agentic-qa-test-architecture-rules` (QA).
- **Backend:** `leo-agentic-manager-product-eng-ddd-cqrs-backend`, `leo-agentic-manager-product-eng-serverless-backend`.
- **Context and CI:** `leo-repo-management-agent-behavior-rules` (weigh per-session token cost; also scheduled, headless and cloud-run work), `leo-agentic-qa-ci-failure-fixer` (parallel CI diagnose-and-fix).
- **Git flow by repo roles:** `leo-agentic-platform-preflight-checks` (report-only checks before a ticket), `leo-agentic-platform-hotfix`, `leo-agentic-platform-backport` (merges the base into the integration branch); they read the base, integration and release branches and the tool keys from the repo's vocabulary (concepts in `leo-agentic-manager-entry-port-vocabulary`).
- **Generalized:** `leo-agentic-platform-ship` (ship a PR end to end by repo roles), `leo-repo-prod-ops-prod-error-triage`, `leo-repo-prod-ops-nonprod-error-triage`, `leo-repo-prod-ops-triage-dependabot`, `leo-repo-dev-ex-analytics-tracking-audit`, `leo-agentic-manager-product-product-ux-research-idea-to-prd`, `leo-agentic-manager-product-product-ux-research-prd-to-tracker-work`, `leo-repo-prod-ops-write-support-articles`, `leo-agentic-qa-test-suite-audit`, `leo-agentic-platform-persisted-schema-migration` (also PR split and release sequencing), `leo-agentic-platform-sst-stage-ops` (CloudFormation export removal, secret fixes, full stage wipe); each reads its tools and paths from the repo's vocabulary keys.
- **New apps:** `leo-agentic-platform-satellite-app-linking`.
- **Shell and environment:** `plugins/leo-repo-guardians/hooks/guards/` (`leo-guard-prod-curl-pkill.sh`, `leo-guard-aws-stripe-destructive.sh`, `leo-guard-lockfiles.sh`, `leo-guard-worktree-rm.sh`, `leo-guard-test-invocation.sh`).
- **Working style:** `leo-agentic-manager-product-eng-coding-principles`, `leo-agentic-qa-debug-bug-fix-verification` (QA), `leo-repo-management-agent-behavior-rules`, `leo-repo-dev-ex-monorepo-health-check` (dev-ex), `leo-shared-engineer-roles`.
- **Session:** capture learnings (see `leo-repo-management-agent-behavior-rules` for session reflection).
- **Feature work:** `leo-agentic-manager-product-design-ui-prototype-design` (after `leo-agentic-manager-product-product-ux-research-idea-to-prd`, before `leo-agentic-manager-product-product-ux-research-prd-to-tracker-work`).
- **Orchestration and review:** `leo-repo-management-routing` (long-form steps of the orchestrator agent), `leo-repo-dev-ex-add-skills-to-organization` (the knowledge-entry skill: place skills, fold corpora, extract external packages, add one rule).
- **Test corpus and strategy:** `leo-agentic-qa-test-suite-audit` (QA; strategy, layer placement, corpus and import-time modes; also e2e spec drift after merges).
- **Setup:** `scripts/setup/leo-setup.py` (vocabulary keys, prerequisites and plugins; a tool, not a plugin skill).
- **Superpowers fallback:** `leo-shared-superpowers-stand-ins` (coverage map and stand-ins when `superpowers` is absent).
- **Coders:** `leo-agentic-manager-product-eng-coder-spec-driven` (research, scope, test-first, verify and report rules shared by every coder agent).
- **Craft rules (vendored from the emil-* skills, Emil Kowalski's design-engineering practice):** `leo-agentic-manager-product-eng-frontend-craft-rules` (performance, forms, touch and keyboard, mobile-web, AI-code cleanup, UI review standards), `leo-repo-visual-foundations-rules` (hierarchy, spacing, states, surfaces, polish), `leo-repo-visual-color-rules`, `leo-repo-visual-typography-rules`, `leo-agentic-qa-pre-launch-sweep` (QA). Merged into existing skills as references: component API into `leo-agentic-manager-product-eng-react-component-rules`, animation guide into `leo-agentic-manager-product-design-ui-motion-rules`, unslop-writing into `leo-agentic-manager-product-design-ui-copy-rules`, live variant picker into `leo-agentic-manager-product-design-ui-prototype-design`, unslop-design into `leo-agentic-manager-product-design-reviewer-critique-review`.
- **Design references:** `leo-agentic-manager-product-design-ui-prototype-design` carries the Mobbin and Refero reference search and the reference-first method in its references.
- **Wiki curation:** `leo-agentic-librarian-curate-wiki` (propose and approve wiki updates from raw sources, user-invoked) reads the repo's `Wiki ...` keys via its alias command `leo-curate-wiki`; governed by `leo-agentic-librarian-docs-governance` which enforces that all docs live in `docs/raw_sources/` first.
- **Ported from `~/.claude`:** `leo-agentic-manager-product-eng-extract-components` (extract, set up and audit a component library; long detail in references); the `leo-agentic-manager-entry-manager-onboard` skill (in `leo-comms`) layers a personal entry shell on a repo's own one.
- **Typed skills and utilities:** `leo-repo-shared-handoff` (note for a teammate taking over), `leo-agentic-platform-pr-hygiene-gate` (pre-PR hygiene gate and PR body lint), `leo-agentic-platform-persisted-schema-migration` (platform; when a change must split into separate PRs), `leo-agentic-platform-sst-stage-ops` (missing or unbound secret), `leo-repo-dev-ex-repo-declutter-cleanup` (dev-ex; delete landed branches and worktrees); the long steps live in each skill's `references/`.
- **Design motion and method:** `leo-agentic-manager-product-design-ui-motion-rules` (animation decisions, easing, springs, gestures, performance, reduced motion).
- **Generalized from repo rules:** `leo-agentic-manager-product-eng-reviewer-frontend-load-speed` (perceived speed), `leo-agentic-manager-product-eng-react-component-rules` → `references/loading-states.md`, `leo-agentic-qa-test-architecture-rules` → `references/test-value.md`.
- **Stack skills from repo style guides:** `leo-agentic-manager-product-eng-app-routing-rules` (code-based routes, layout guards, typed navigation, the link wrapper); the `Formatter settings` key is in `leo-agentic-manager-entry-port-vocabulary`.
- **Personal copy:** `leo-agentic-copywriter-copy-builder` (drafts personal-site copy and work notes from a brief and claim ledger; only ledger claims may appear) and `leo-agentic-copywriter-copy-reviewer` (hard copy review; one engine, one reference per content type). Builder/reviewer split: the reviewer runs in a fresh context, max two rounds. The `leo-copywriter` plugin is housed in this repo for now and is intended to move to its own repository later.
- **Moved out:** the resume/cover-letter skills live in the separate `leo-personal-life-plugin` repository.

## Skills by phase

The skill folders are flat (`skills/<name>/`); each skill's spec-driven development phase is listed here.

- **0-core:** `leo-repo-shared-create-slides-artifact`, `leo-repo-shared-handoff`, `leo-shared-superpowers-stand-ins`, `leo-repo-shared-write-team-messages`, `leo-agentic-manager-entry-port-vocabulary`, `leo-repo-adapters-vocabulary`, `leo-repo-shared-whats-next`, `leo-repo-shared-main`, `leo-repo-shared-auq`
- **1-specify:** `leo-agentic-manager-product-product-ux-research-idea-to-prd`, `leo-agentic-manager-product-design-ui-prototype-design`, `leo-repo-prod-ops-write-support-articles`, `leo-agentic-manager-product-design-ux-rules`
- **2-plan:** `leo-agentic-manager-product-product-ux-research-create-tracker-issue`, `leo-agentic-manager-product-eng-coding-principles`, `leo-agentic-manager-product-product-ux-research-prd-to-tracker-work`, `leo-repo-prod-ops-prod-error-triage`, `leo-repo-prod-ops-nonprod-error-triage`, `leo-agentic-platform-preflight-checks`, `leo-agentic-platform-persisted-schema-migration` (platform)
- **3-implement:** `leo-agentic-manager-product-eng-serverless-backend`, `leo-agentic-manager-product-eng-coder-spec-driven`, `leo-agentic-manager-product-eng-ddd-cqrs-backend`, `leo-agentic-manager-product-design-ui-motion-rules`, `leo-agentic-manager-product-eng-reviewer-frontend-load-speed`, `leo-product-eng-scaffold-backend-module`, `leo-agentic-manager-product-eng-react-component-rules`, `leo-agentic-manager-product-eng-frontend-api-layer`, `leo-agentic-manager-product-eng-app-routing-rules`, `leo-agentic-manager-product-eng-storybook-rules`, `leo-agentic-manager-product-eng-typescript-rules`, `leo-agentic-manager-product-eng-zod-schema-rules`
- **4-verify:** `leo-agentic-manager-product-eng-reviewer-convention-audit` (leo-eng-reviewer), `leo-agentic-qa-debug-bug-fix-verification` (QA), `leo-agentic-manager-product-design-reviewer-critique-review` (leo-ui-designer-reviewer), `leo-agentic-platform-pr-hygiene-gate`, `leo-agentic-qa-test-architecture-rules` (QA) `leo-agentic-qa-pre-launch-sweep` (QA; whole-app ship check before a launch), `leo-agentic-manager-product-eng-frontend-craft-rules` (leo-eng-reviewer; UI diff standards).
- **5-ship:** `leo-agentic-platform-git-flow-release` (platform), `leo-agentic-platform-backport` (platform), `leo-agentic-platform-retarget-branch` (platform); `leo-agentic-platform-ship`, `leo-agentic-platform-promote` (platform — release manager); `leo-agentic-qa-sign-off` (QA — independent sign-off before ship)
- **6-maintain:** `leo-agentic-librarian-curate-wiki`, `leo-agentic-platform-hotfix` (prod-ops); `leo-agentic-qa-ci-failure-fixer`, `leo-agentic-platform-sst-stage-ops` (platform)
- **7-analysis:** `leo-agentic-manager-product-eng-extract-components`, `leo-repo-dev-ex-repo-declutter-cleanup` (dev-ex), `leo-repo-dev-ex-monorepo-health-check` (dev-ex), `leo-agentic-qa-test-suite-audit`, `leo-repo-dev-ex-analytics-tracking-audit`, `leo-agentic-librarian-docs-governance` (librarian)
- **8-agent-improvement:** `leo-repo-dev-ex-add-skills-to-organization` (dev-ex), `leo-repo-management-agent-behavior-rules`, `leo-repo-dev-ex-session-prompt-audit` (dev-ex), `leo-repo-dev-ex-find-enforcement-opportunities` (dev-ex)

## Deleted plugins

`leo-orchestrator-review`, `leo-orchestrator-plan` (replaced by `leo-agentic-manager-entry`), `leo-product-code`, `leo-product-ideate` and `leo-product-design-ui` are deleted; their skills moved to `leo-agentic-manager-entry`, `leo-product` and `leo-shared` per the mapping above. See `docs/raw_sources/plugin-reorganization-plan.md`.
