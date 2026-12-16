```mermaid
flowchart TB
    A["Skills"]:::main
    B["Raw source: skills.md"]:::support
    A --> B

    classDef main fill:#e3f2fd,stroke:#1565c0,stroke-width:2px
    classDef support fill:#fff3e0,stroke:#ef6c00,stroke-width:2px
```

# Skills and agents

Agents (preloaded skills per agent are in each plugin's `agents/` folder): `leo-manager-entry` (org-wide Tech Lead / EM orchestrator); `leo-ux-researcher`, `leo-pm-reviewer`, `leo-ui-designer`, `leo-ui-designer-reviewer`, `leo-eng`, `leo-eng-reviewer`; `leo-platform` (release manager / DevOps); `leo-dev-ex` and `leo-dev-ex-reviewer`.

## Skill → plugin → layer mapping

| Skill | Plugin | Layer | Role |
|---|---|---|---|
| `leo-use-case-idea-to-prd` | leo-domain-product-research | domain | leo-ux-researcher |
| `leo-init-product-context` | leo-domain-product-research | domain | leo-ux-researcher |
| `leo-use-case-prd-to-tracker-work` | leo-application | application | leo-ux-researcher |
| `leo-create-tracker-issue` | leo-domain-product-research | domain | leo-ux-researcher |
| `leo-reviewing` | leo-domain-product-research | domain | leo-ux-researcher |
| `leo-email-practices` | leo-domain-product-research | domain | leo-ui-designer |
| `leo-plg` | leo-domain-product-research | domain | leo-ux-researcher |
| `leo-site-ui-refresh` | leo-domain-product-research | domain | leo-ux-researcher |
| `leo-agentic-manager-product-design-canvas-spec` | leo-domain-product | domain | leo-ui-designer |
| `leo-agentic-manager-product-design-ui-motion-rules` | leo-domain-product | domain | leo-ui-designer |
| `leo-agentic-manager-product-design-ui-prototype-design` | leo-domain-product | domain | leo-ui-designer |
| `leo-foundations-rules` | leo-domain-visual | domain | library (visual foundations) |
| `leo-color-rules` | leo-domain-visual | domain | library (visual foundations) |
| `leo-typography-rules` | leo-domain-visual | domain | library (visual foundations) |
| `leo-web-design-rules` | leo-domain-visual | domain | library (web design) |
| `leo-slide-design-rules` | leo-domain-visual | domain | library (slide design) |
| `leo-visual-critique-review` | leo-domain-visual | domain | library (visual review) |
| `leo-domain-visual-init-design-context` | leo-domain-visual | domain | library (DESIGN.md init) |
| `leo-agentic-manager-product-design-user-journey-flow-design` | leo-domain-product | domain | leo-ui-designer |
| `leo-agentic-manager-product-design-ux-rules` | leo-domain-product | domain | leo-ui-designer |
|| `leo-agentic-manager-product-design-reviewer-critique-review` | leo-domain-product | domain | leo-ui-designer-reviewer ||
|| `leo-product-eng-coder-spec-driven` | leo-domain-engineering | domain | leo-eng ||
|| `leo-product-eng-ddd-cqrs-backend` | leo-domain-engineering | domain | leo-eng ||
|| `leo-product-eng-auth` | leo-domain-engineering | domain | leo-eng ||
|| `leo-product-eng-email` | leo-domain-engineering | domain | leo-eng ||
|| `leo-product-eng-serverless-backend` | leo-domain-engineering | domain | leo-eng ||
| `leo-product-eng-frontend-api-layer` | leo-domain-engineering | domain | leo-eng |
| `leo-product-eng-react-component-rules` | leo-domain-engineering | domain | leo-eng |
| `leo-product-eng-frontend-craft-rules` | leo-domain-engineering | domain | leo-eng |
| `leo-product-eng-app-routing-rules` | leo-domain-engineering | domain | leo-eng |
| `leo-product-eng-typescript-rules` | leo-domain-engineering | domain | leo-eng |
| `leo-product-eng-zod-schema-rules` | leo-domain-engineering | domain | leo-eng |
| `leo-product-eng-coding-principles` | leo-domain-engineering | domain | leo-eng |
| `leo-product-eng-scaffold-backend-module` | leo-domain-engineering | domain | leo-eng |
| `leo-command-to-skill-alias` | leo-domain-dev-ex | domain | DevEx |
| `leo-cut-text` | leo-domain-dev-ex | domain | DevEx |
| `leo-product-eng-extract-components` | leo-domain-engineering | domain | leo-eng |
| `leo-satellite-app-linking` | leo-domain-product | domain | leo-eng |
| `leo-ci-failure-fixing` | leo-domain-product | domain | leo-eng |
| `leo-preflight-checks` | leo-domain-product | domain | leo-eng |
| `leo-pr-hygiene-gate` | leo-domain-product | domain | leo-eng |
| `leo-product-eng-reviewer-convention-audit` | leo-domain-engineering | domain | leo-eng-reviewer |
| `leo-product-eng-reviewer-frontend-load-speed` | leo-domain-engineering | domain | leo-eng-reviewer |
| `leo-debug-bug-fix-verification` | leo-domain-qa | domain | QA |
| `leo-test-architecture-rules` | leo-domain-qa | domain | QA |
| `leo-test-suite-audit` | leo-domain-qa | domain | QA |
| `leo-sign-off` | leo-domain-qa | domain | QA |
| `leo-pre-launch-sweep` | leo-domain-qa | domain | QA |
| `leo-journey-walk` | leo-domain-qa | domain | QA |
| `leo-product-eng-security-rules` | leo-domain-engineering | domain | leo-eng |
| `leo-security-pre-launch-sweep` | leo-domain-security | domain | Security |
| `leo-security-sign-off` | leo-domain-security | domain | Security |
| `leo-analytics-tracking-audit` | leo-domain-dev-ex | domain | DevEx |
| `leo-use-case-nonprod-error-triage` | leo-application | application | Product Ops |
| `leo-use-case-prod-error-triage` | leo-application | application | Product Ops |
| `leo-use-case-prod-error-resolution` | leo-application | application | Product Ops |
| `leo-use-case-triage-dependabot` | leo-application | application | Product Ops |
| `leo-use-case-triage-inbox` | leo-application | application | Product Ops |
| `leo-use-case-plan-my-cycle` | leo-application | application | Product Ops |
| `leo-use-case-triage-pr-comments` | leo-application | application | Product Ops |
| `leo-use-case-write-support-articles` | leo-application | application | Product Ops |
| `leo-ship` | leo-domain-platform | domain | platform |
| `leo-preferences` | leo-infra-administration | infra | Personal |
| `leo-admin-dependencies` | leo-infra-administration | infra | Dependencies |
| `leo-manager-entry-dependencies` | leo-infra-management | infra | Dependencies |
| `leo-shared-dependencies` | leo-common | domain | Dependencies |
| `leo-comms-dependencies` | leo-domain-management | domain | Dependencies |
| `leo-handoff` | leo-common | domain | Communication |
| `leo-write-team-messages` | leo-common | domain | Communication |
| `leo-create-slides-artifact` | leo-common | domain | Communication |
| `leo-decision-artifact` | leo-common | domain | Communication |
| `leo-dev-ex-dependencies` | leo-domain-dev-ex | domain | Dependencies |
| `leo-port-tracker` | leo-infra-ports | domain | Adapters |
| `leo-port-support-inbox` | leo-infra-ports | domain | Adapters |
| `leo-port-error-monitor` | leo-infra-ports | domain | Adapters |
| `leo-port-library-docs` | leo-infra-ports | domain | Adapters |
| `leo-infra-adapters-airtable` | leo-infra-adapters | infra | Adapters |
| `leo-infra-adapters-intercom` | leo-infra-adapters | infra | Adapters |
| `leo-infra-adapters-launchdarkly` | leo-infra-adapters | infra | Adapters |
| `leo-infra-adapters-linear` | leo-infra-adapters | infra | Adapters |
| `leo-infra-adapters-sentry` | leo-infra-adapters | infra | Adapters |
| `leo-infra-adapters-slack` | leo-infra-adapters | infra | Adapters |
| `leo-infra-adapters-posthog` | leo-infra-adapters | infra | Adapters |
| `leo-infra-adapters-vocabulary` | leo-infra-adapters | infra | Registry |
|| `leo-agent-behavior-rules` | leo-common | domain | Soft skills ||
|| `leo-routing` | leo-common | domain | Soft skills ||
|| `leo-manager-entry-manager-onboard` | leo-domain-management | domain | Soft skills ||
|| `leo-shared-engineer-roles` | leo-common | domain | Soft skills ||
|| `leo-dev-servers` | leo-common | domain | Soft skills ||
|| `leo-impersonate-role` | leo-domain-management | domain | Soft skills ||
|| `leo-rebuild-wiki` | leo-domain-documentation | domain | Librarian (wiki rebuild) ||
|| `leo-wiki-guidelines` | leo-domain-documentation | domain | Librarian (wiki guidelines) ||
|| `leo-merge-gate` | leo-domain-platform | domain | platform ||
|| `leo-port-analytics` | leo-infra-ports | domain | Registry ||
| `leo-port-vocabulary` | leo-infra-ports | domain | Registry |
| `leo-use-case-refresh-ui` | leo-application | application | Tech Lead / EM |
| `leo-use-case-bugfix` | leo-application | application | Tech Lead / EM |
| `leo-use-case-create-feature` | leo-application | application | Tech Lead / EM |
| `leo-use-case-refactor` | leo-application | application | Tech Lead / EM |
| `leo-use-case-write-docs` | leo-application | application | Tech Lead / EM |
| `leo-use-case-add-content` | leo-application | application | Tech Lead / EM |
| `leo-use-case-docs-consistency-audit` | leo-application | application | Tech Lead / EM |
| `leo-use-case-umbrella-pr-ship` | leo-application | application | Tech Lead / EM |
| `leo-use-case-designer-quality-review` | leo-application | application | Tech Lead / EM |
| `leo-assign-issue` | leo-domain-management | domain | Tech Lead / EM |
| `leo-docs-governance` | leo-domain-documentation | domain | Librarian (docs governance) |
| `leo-copy-building` | leo-domain-copywriting | domain | Personal copy |
| `leo-copy-reviewing` | leo-domain-copywriting | domain | Personal copy |
| `leo-visual-design` | leo-domain-visual | domain | leo-visual-designer-builder / leo-visual-designer-reviewer |
| `leo-eng-agent-soul` | leo-infra-souls | infra | leo-eng |
| `leo-eng-reviewer-agent-soul` | leo-infra-souls | infra | leo-eng-reviewer |
| `leo-pm-reviewer-agent-soul` | leo-infra-souls | infra | leo-pm-reviewer |
| `leo-ui-designer-agent-soul` | leo-infra-souls | infra | leo-ui-designer |
| `leo-prototype-builder-agent-soul` | leo-infra-souls | infra | leo-ui-designer |
| `leo-prototype-reviewer-agent-soul` | leo-infra-souls | infra | leo-ui-designer |
| `leo-ui-designer-reviewer-agent-soul` | leo-infra-souls | infra | leo-ui-designer-reviewer |
| `leo-qa-agent-soul` | leo-infra-souls | infra | QA |
| `leo-security-agent-soul` | leo-infra-souls | infra | Security |
| `leo-visual-designer-visual-design-builder-agent-soul` | leo-infra-souls | infra | leo-visual-designer-builder |
| `leo-visual-designer-visual-design-reviewer-agent-soul` | leo-infra-souls | infra | leo-visual-designer-reviewer |
| `leo-copywriter-builder-agent-soul` | leo-infra-souls | infra | Personal copy |
| `leo-copywriter-reviewer-agent-soul` | leo-infra-souls | infra | Personal copy |
| `leo-librarian-builder-agent-soul` | leo-infra-souls | infra | Librarian |
| `leo-librarian-reviewer-agent-soul` | leo-infra-souls | infra | Librarian |
| `leo-platform-agent-soul` | leo-infra-souls | infra | platform |

## Use-case skills in leo-application

All use-case skills are named `leo-use-case-*` and live in `plugins/leo-application/skills/`:

| Skill | What it does | Workflow |
|---|---|---|
| `leo-use-case-add-content` | Add a page/post/note to the site | `workflows/add-content.yml` |
| `leo-use-case-bugfix` | Reproduce, root-cause, fix, verify a bug | `workflows/bugfix.yml` |
| `leo-use-case-create-feature` | Spec, design, implement, review, ship a feature | `workflows/create-feature.yml` |
| `leo-use-case-prod-error-triage` | Triage unresolved PROD errors | `workflows/prod-error-triage.yml` |
| `leo-use-case-nonprod-error-triage` | Triage unresolved NON-PROD errors | `workflows/nonprod-error-triage.yml` |
| `leo-use-case-prod-error-resolution` | Fix triaged errors (umbrella PR) | — |
| `leo-use-case-triage-inbox` | Triage CI, errors, support, Linear inboxes | `workflows/triage-inbox.yml` |
| `leo-use-case-plan-my-cycle` | List my Todo and In Progress issues of the current cycle across teams, propose a plan, stop for approval | — |
| `leo-use-case-triage-pr-comments` | Triage comments on PRs and tracker issues | `workflows/triage-pr-comments.yml` |
| `leo-use-case-triage-dependabot` | Triage open Dependabot PRs | `workflows/triage-dependabot.yml` |
| `leo-use-case-write-support-articles` | Write support-center articles from inbox themes | `workflows/write-support-articles.yml` |
| `leo-use-case-write-docs` | Write documentation for a change or feature | `workflows/write-docs.yml` |
| `leo-use-case-refactor` | Restructure code without adding capability | `workflows/refactor.yml` |
| `leo-use-case-refresh-ui` | UI refresh / visual polish of a surface | `workflows/refresh-ui.yml` |
| `leo-use-case-designer-quality-review` | Review design quality before implementation | — |

## Workflow skills (no separate skill, invoked via workflow)

| Skill | Plugin | Layer | Role |
|---|---|---|---|
| `leo-use-case-idea-to-prd` | leo-application | application | leo-ux-researcher |
| `leo-use-case-prd-to-tracker-work` | leo-application | application | leo-ux-researcher |
| `leo-use-case-product-flow-coordination` | leo-application | application | Product flow coordination |

Every command in `plugins/leo-infra-administration/commands/` is a thin alias of a skill, except `auq`, a standalone command that calls `ask-user` on the pending decision ("auq" means ask-user). `leo-triage-sentry-nonprod` and `leo-triage-sentry-prod` alias `leo-use-case-nonprod-error-triage` and `leo-use-case-prod-error-triage`, `leo-add-skills-to-organization` and `leo-add-rule` alias `leo-domain-dev-ex-add-skills-to-organization` (the latter its add-one-rule mode). `leo-init-product` and `leo-init-design` alias `leo-init-product-context` and `leo-domain-visual-init-design-context`. `leo-triage-inbox` and `leo-triage-pr-comments` alias `leo-use-case-triage-inbox` and `leo-use-case-triage-pr-comments`. `leo-plan-my-cycle` aliases `leo-use-case-plan-my-cycle`. `leo-whats-next` aliases `leo-whats-next` ("what is next"); `pb` aliases `leo-whats-next` (the progress bar). Commands that share their skill's name: `leo-curate-wiki`, `leo-hotfix`, `leo-ship`, `leo-promote`, `leo-backport`, `leo-retarget-branch`, `leo-create-tracker-issue`, `leo-extract-components`, `leo-session-prompt-audit`, `leo-triage-dependabot`, `leo-find-enforcement-opportunities`.

## Skill notes

- **Vocabulary:** `leo-port-vocabulary` (every concept a skill may name, its vocabulary key, and the stop-ask-save protocol for an undefined key).
- **Language and schemas:** `leo-product-eng-typescript-rules`, `leo-product-eng-zod-schema-rules`.
- **Frontend:** `leo-product-eng-react-component-rules`, `leo-product-eng-frontend-api-layer`, `leo-product-eng-storybook-rules`, `leo-product-eng-app-routing-rules`, `leo-product-eng-reviewer-frontend-load-speed` (leo-eng-reviewer), `leo-test-architecture-rules` (QA).
- **Backend:** `leo-product-eng-ddd-cqrs-backend`, `leo-product-eng-serverless-backend`.
- **Context and CI:** `leo-agent-behavior-rules` (weigh per-session token cost; also scheduled, headless and cloud-run work), `leo-ci-failure-fixing` (parallel CI diagnose-and-fix).
- **Git flow by repo roles:** `leo-preflight-checks` (report-only checks before a ticket), `leo-hotfix`, `leo-backport` (merges the base into the integration branch); they read the base, integration and release branches and the tool keys from the repo's vocabulary (concepts in `leo-port-vocabulary`).
- **Generalized:** `leo-ship` (ship a PR end to end by repo roles), `leo-use-case-prod-error-triage`, `leo-use-case-nonprod-error-triage`, `leo-use-case-triage-dependabot`, `leo-analytics-tracking-audit`, `leo-use-case-idea-to-prd`, `leo-use-case-prd-to-tracker-work`, `leo-use-case-write-support-articles`, `leo-test-suite-audit`, `leo-persisted-schema-migration` (also PR split and release sequencing), `leo-sst-stage-ops` (CloudFormation export removal, secret fixes, full stage wipe); each reads its tools and paths from the repo's vocabulary keys.
- **New apps:** `leo-satellite-app-linking`.
- **Shell and environment:** `plugins/leo-infra-guard/hooks/guards/` (`leo-guard-prod-curl-pkill.sh`, `leo-guard-aws-stripe-destructive.sh`, `leo-guard-lockfiles.sh`, `leo-guard-worktree-rm.sh`, `leo-guard-test-invocation.sh`).
- **Working style:** `leo-product-eng-coding-principles`, `leo-debug-bug-fix-verification` (QA), `leo-agent-behavior-rules`, `leo-monorepo-health-check` (dev-ex), `leo-shared-engineer-roles`.
- **Session:** capture learnings (see `leo-agent-behavior-rules` for session reflection).
- **Feature work:** `leo-agentic-manager-product-design-ui-prototype-design` (after `leo-use-case-idea-to-prd`, before `leo-use-case-prd-to-tracker-work`).
- **Orchestration and review:** `leo-routing` (long-form steps of the orchestrator agent), `leo-domain-dev-ex-add-skills-to-organization` (the knowledge-entry skill: place skills, fold corpora, extract external packages, add one rule).
- **Test corpus and strategy:** `leo-test-suite-audit` (QA; strategy, layer placement, corpus and import-time modes; also e2e spec drift after merges).
- **Setup:** `scripts/setup/leo-setup.py` (vocabulary keys, prerequisites and plugins; a tool, not a plugin skill).
- **Superpowers fallback:** `leo-shared-superpowers-stand-ins` (coverage map and stand-ins when `superpowers` is absent).
- **Coders:** `leo-product-eng-coder-spec-driven` (research, scope, test-first, verify and report rules shared by every coder agent).
- **Craft rules:** `leo-product-eng-frontend-craft-rules` (performance, forms, touch and keyboard, mobile-web, AI-code cleanup, UI review standards), `leo-foundations-rules` (hierarchy, spacing, states, surfaces, polish), `leo-color-rules`, `leo-typography-rules`, `leo-pre-launch-sweep` (QA).
- **Design references:** `leo-agentic-manager-product-design-ui-prototype-design` carries the Mobbin and Refero reference search and the reference-first method in its references.
- **Wiki curation:** `leo-curate-wiki` (propose and approve wiki updates from raw sources, user-invoked) reads the repo's `Wiki ...` keys via its alias command `leo-curate-wiki`; governed by `leo-docs-governance` which enforces that all docs live in `docs/raw_sources/` first.
- **Ported from `~/.claude`:** `leo-product-eng-extract-components` (extract, set up and audit a component library; long detail in references); the `leo-manager-entry-manager-onboard` skill (in `leo-domain-management`) layers a personal entry shell on a repo's own one.
- **Typed skills and utilities:** `leo-handoff` (note for a teammate taking over), `leo-pr-hygiene-gate` (pre-PR hygiene gate and PR body lint), `leo-persisted-schema-migration` (platform; when a change must split into separate PRs), `leo-sst-stage-ops` (missing or unbound secret), `leo-domain-dev-ex-declutter-cleanup` (dev-ex; delete landed branches and worktrees); the long steps live in each skill's `references/`.
- **Personal copy:** `leo-copy-building` (drafts personal-site copy and work notes from a brief and claim ledger; only ledger claims may appear) and `leo-copy-reviewing` (hard copy review; one engine, one reference per content type). Builder/reviewer split: the reviewer runs in a fresh context, max two rounds. The `leo-copywriter` plugin is housed in this repo for now and is intended to move to its own repository later.
- **Moved out:** the resume/cover-letter skills live in the separate `leo-personal-life-plugin` repository.

## Skills by phase

The skill folders are flat (`skills/<name>/`); each skill's spec-driven development phase is listed here.

- **0-core:** `leo-create-slides-artifact`, `leo-handoff`, `leo-shared-superpowers-stand-ins`, `leo-write-team-messages`, `leo-port-vocabulary`, `leo-infra-adapters-vocabulary`, `leo-whats-next`, `leo-main`, `leo-auq`, `leo-manager-entry-agent-soul`, `leo-domain-shared-pb`, `leo-composition-root`
- **1-specify:** `leo-use-case-idea-to-prd`, `leo-agentic-manager-product-design-ui-prototype-design`, `leo-use-case-write-support-articles`, `leo-agentic-manager-product-design-ux-rules`
- **2-plan:** `leo-create-tracker-issue`, `leo-product-eng-coding-principles`, `leo-use-case-prd-to-tracker-work`, `leo-use-case-prod-error-triage`, `leo-use-case-nonprod-error-triage`, `leo-preflight-checks`, `leo-persisted-schema-migration` (platform)
- **3-implement:** `leo-product-eng-serverless-backend`, `leo-product-eng-coder-spec-driven`, `leo-product-eng-ddd-cqrs-backend`, `leo-agentic-manager-product-design-ui-motion-rules`, `leo-product-eng-reviewer-frontend-load-speed`, `leo-product-eng-scaffold-backend-module`, `leo-product-eng-react-component-rules`, `leo-product-eng-frontend-api-layer`, `leo-product-eng-app-routing-rules`, `leo-product-eng-storybook-rules`, `leo-product-eng-typescript-rules`, `leo-product-eng-zod-schema-rules`
- **4-verify:** `leo-product-eng-reviewer-convention-audit` (leo-eng-reviewer), `leo-debug-bug-fix-verification` (QA), `leo-agentic-manager-product-design-reviewer-critique-review` (leo-ui-designer-reviewer), `leo-pr-hygiene-gate`, `leo-test-architecture-rules` (QA) `leo-pre-launch-sweep` (QA; whole-app ship check before a launch), `leo-product-eng-frontend-craft-rules` (leo-eng-reviewer; UI diff standards).
- **5-ship:** `leo-git-flow-release` (platform), `leo-backport` (platform), `leo-retarget-branch` (platform); `leo-ship`, `leo-promote` (platform — release manager); `leo-sign-off` (QA — independent sign-off before ship)
- **6-maintain:** `leo-curate-wiki`, `leo-hotfix` (prod-ops); `leo-ci-failure-fixing`, `leo-sst-stage-ops` (platform)
- **7-analysis:** `leo-product-eng-extract-components`, `leo-domain-dev-ex-declutter-cleanup` (dev-ex), `leo-monorepo-health-check` (dev-ex), `leo-test-suite-audit`, `leo-analytics-tracking-audit`, `leo-docs-governance` (librarian)
- **8-agent-improvement:** `leo-domain-dev-ex-add-skills-to-organization` (dev-ex), `leo-agent-behavior-rules`, `leo-domain-dev-ex-session-prompt-audit` (dev-ex), `leo-domain-dev-ex-find-enforcement-opportunities` (dev-ex)

## Deleted plugins

`leo-orchestrator-review`, `leo-orchestrator-plan` (replaced by `leo-manager-entry`), `leo-product-code`, `leo-product-ideate` and `leo-product-design-ui` are deleted; their skills moved to `leo-manager-entry`, `leo-product` and `leo-shared` per the mapping above. See `docs/raw_sources/plugin-reorganization-plan.md`.
