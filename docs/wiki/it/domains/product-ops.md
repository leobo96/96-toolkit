# Plugin reorganization plan

## Plugin reorganization plan

> **Superseded (historical):** written before the 13-plugin layout (`leo-registry`, `leo-shared`, `leo-ctpo` and others). Plugin names below may be old; see ARCHITECTURE.md and `plugins/leo-registry/skills/leo-registry/references/modules.md` for the current state.

# Plugin Reorganization Plan — Role-Based Structure

## Goal

Reorganize `leo-agent-plugins` into plugins that mirror real company roles. Every skill carries the name of its plugin (`leo-[plugin]-[skill]`; product skills prefixed `leo-product-[role]-`), lives in exactly one plugin, and there are no symlinks or duplicates. Reviewer roles (leo-eng-reviewer, leo-ui-designer-reviewer) check that conventions are respected; PM and leo-head-of-product impersonate all roles.

## Plugin directory structure

| Plugin | Real-world role | Folder |
|---|---|---|
| leo-product | Product team (separate agents; PM impersonates all) | `plugins/leo-agentic-manager-product/` |
| leo-qa | Independent QA | `plugins/leo-agentic-qa/` |
| leo-platform | Platform / DevOps (release manager: promotion to prod, ship PRs, CI/CD) | `plugins/leo-agentic-platform/` |
| leo-dev-ex | DevEx | `plugins/leo-domain-dev-ex/` |
| leo-prod-ops | Product Ops / SRE | `plugins/leo-application/` |
| leo-ctpo | Tech Lead / EM (org-wide orchestrator) | `plugins/leo-ctpo/` |
| leo-soft-skills | Soft skills (outside role hierarchy, every agent relies on them) | `plugins/leo-soft-skills/` |
|| leo-constitution | Cross-cutting infrastructure | `plugins/leo-constitution/` |
||| leo-librarian | Librarian (docs governance: raw_sources as source of truth, wiki curation reads from raw_sources) | `plugins/leo-agentic-librarian/` |
||| leo-admin-commands | User-only commands (`disable-model-invocation: true`) | `plugins/leo-admin-commands/` |

Deleted or emptied: `leo-orchestrator-review`, `leo-orchestrator-plan` (replaced by `leo-ctpo`), `leo-product-code`, `leo-product-ideate`, `leo-product-design-ui`.

## Roles inside leo-product

| Role | Agent file |
|---|---|
| leo-ux-researcher | `plugins/leo-agentic-manager-product/agents/leo-ux-researcher.md` |
| leo-ui-designer | `plugins/leo-agentic-manager-product/agents/leo-ui-designer.md` |
| leo-ui-designer-reviewer | `plugins/leo-agentic-manager-product/agents/leo-ui-designer-reviewer.md` |
| leo-eng | `plugins/leo-agentic-manager-product/agents/leo-eng.md` |
| leo-eng-reviewer | `plugins/leo-agentic-manager-product/agents/leo-eng-reviewer.md` |
| leo-head-of-product | `plugins/leo-agentic-manager-product/agents/leo-head-of-product.md` (impersonates leo-ux-researcher, leo-ui-designer, leo-ui-designer-reviewer, leo-eng, leo-eng-reviewer) |

## Skill rename mapping

| From | To |
|---|---|
| leo-product-idea-to-prd | leo-product-ux-research-idea-to-prd |
| leo-use-case-prd-to-tracker-work | leo-product-ux-research-prd-to-tracker-work |
| leo-create-tracker-issue | leo-product-ux-research-create-tracker-issue |
| leo-leo-design-canvas-spec | leo-agentic-manager-product-design-canvas-spec |
| leo-ui-motion-rules | leo-agentic-manager-product-design-ui-motion-rules |
| leo-ui-prototype-leo-design | leo-agentic-manager-product-design-ui-prototype-design |
| leo-user-journey-flow-leo-design | leo-agentic-manager-product-design-user-journey-flow-design |
| leo-ux-rules | leo-agentic-manager-product-design-ux-rules |
| leo-leo-design-critique-review | leo-agentic-manager-product-design-reviewer-critique-review |
| leo-coder-spec-driven | leo-product-eng-coder-spec-driven |
| leo-ddd-cqrs-backend | leo-product-eng-ddd-cqrs-backend |
| leo-serverless-backend | leo-product-eng-serverless-backend |
| leo-frontend-api-layer | leo-product-eng-frontend-api-layer |
| leo-react-component-rules | leo-product-eng-react-component-rules |
| leo-app-routing-rules | leo-product-eng-app-routing-rules |
| leo-typescript-rules | leo-product-eng-typescript-rules |
| leo-zod-schema-rules | leo-product-eng-zod-schema-rules |
| leo-coding-principles | leo-product-eng-coding-principles |
| leo-scaffold-backend-module | leo-product-eng-scaffold-backend-module |
| leo-extract-components | leo-product-eng-extract-components |
| leo-satellite-app-handoff | leo-satellite-app-linking |
| leo-ci-failure-fixing | leo-ci-failure-fixing |
| leo-preflight-checks | leo-preflight-checks |
| leo-pr-hygiene-gate | leo-pr-hygiene-gate |
| leo-convention-audit | leo-product-eng-reviewer-convention-audit |
| leo-frontend-load-speed | leo-product-eng-reviewer-frontend-load-speed |
| leo-debug-bug-fix-verification | leo-debug-bug-fix-verification |
| leo-test-architecture-rules | leo-test-architecture-rules |
| leo-test-suite-audit | leo-test-suite-audit |
| leo-ship | leo-ship |
| leo-promote | leo-promote |
| leo-git-flow-release | leo-git-flow-release |
| leo-backport | leo-backport |
| leo-retarget-branch | leo-retarget-branch |
| leo-persisted-schema-migration | leo-persisted-schema-migration |
| leo-sst-stage-ops | leo-sst-stage-ops |
| leo-add-rule | leo-domain-dev-ex-add-skills-to-organization |
| leo-find-enforcement-opportunities | leo-domain-dev-ex-find-enforcement-opportunities |
| leo-add-skills-to-organization | leo-domain-dev-ex-add-skills-to-organization |
| leo-session-prompt-audit | leo-domain-dev-ex-session-prompt-audit |
| leo-monorepo-health-check | leo-monorepo-health-check |
| leo-domain-dev-ex-declutter-cleanup | leo-domain-dev-ex-declutter-cleanup |
| leo-analytics-tracking-audit | leo-analytics-tracking-audit |
| leo-hotfix | leo-hotfix |
| leo-use-case-prod-error-triage | leo-use-case-prod-error-triage |
| leo-use-case-nonprod-error-triage | leo-use-case-nonprod-error-triage |
| leo-triage-dependabot | leo-use-case-triage-dependabot |
| leo-use-case-write-support-articles | leo-use-case-write-support-articles |
| leo-orchestrator-playbook-steps | leo-ctpo-manager-playbook |
| leo-orchestrator-sync-personal | leo-ctpo-manager-onboard |
| leo-skill-policy-exec-refactor | leo-dev-ex-skill-policy-exec-refactor |
| leo-soft-skills-repo-concepts | leo-constitution |
| leo-agent-behavior-rules | leo-constitution-agent-behavior-rules |
| leo-engineer-roles | leo-constitution-engineer-roles |
| leo-superpowers-stand-ins | leo-constitution-superpowers-stand-ins |

`leo-command-to-skill-alias` stays in `leo-dev-ex` (not renamed).

## What to touch per skill rename

1. `git mv` the skill directory to its new name.
2. Patch `SKILL.md` frontmatter `name:` field to the new name.
3. Patch `description:` line to reflect the new plugin/role.
4. Update all internal references to the old skill name (`references/`, alias files under `plugins/leo-admin-commands/commands/`, agent files that reference the skill).

## Global files updated

- `.claude-plugin/marketplace.json` — plugin list and descriptions
- `scripts/create_manifests.py` — plugin entries (regenerates `plugins/*/.claude-plugin/plugin.json`)
- `tests/lib.sh` — `SKILL_PLUGINS` array
- `docs/raw_sources/plugin-reorganization-plan.md` — this file (skill → plugin mapping table)
- `docs/raw_sources/skills.md` — skill phase groups and role annotations; every skill name listed
- Agent files — `plugins/leo-ctpo/agents/leo-ctpo.md` (was `leo-orchestrator-plan.md`), new `plugins/leo-agentic-manager-product/agents/{leo-ux-researcher,leo-ui-designer,leo-ui-designer-reviewer,leo-eng,leo-eng-reviewer,leo-head-of-product}.md`
- Shared-command alias files under `plugins/leo-admin-commands/commands/`

## Verification

Run `bash tests/run.sh` — only pre-existing failures allowed (`leo-coder-build` name mismatch, `BIOME` unbound). No new failures.

## Constraint verification

- [x] No symlinks
- [x] No duplication — each skill in exactly one plugin
- [x] Reviewer checks conventions are respected (leo-eng-reviewer: convention audit + frontend load speed; leo-ui-designer-reviewer: leo-ui-designer critique)
- [x] PM and leo-head-of-product impersonate all product roles


## Reorganization proposal

> **Superseded (historical):** written before the 13-plugin layout (`leo-registry`, `leo-shared`, `leo-ctpo` and others). Plugin names below may be old; see ARCHITECTURE.md and `plugins/leo-registry/skills/leo-registry/references/modules.md` for the current state.

# Skill Reorganization Proposal (SKILL.md-focused)

Based on reading all 74 SKILL.md files line by line. Delegation to references is substantially complete; this proposal reorganizes skills by what their SKILL.md says they do (human-descriptive names), grouped into ≤20 clusters biased towards minimum.

## Delegation status (policy/exec pattern)

| Status | Count | Details |
|--------|-------|---------|
| Delegates to `references/` | ~60 skills | SKILL.md = policy; `references/*.md` = mechanics |
| Self-contained (no refs needed) | ~10 skills | Small skills where inline content IS the policy |
| Vendored third-party | 3 commands | `tech-resume-optimizer`, `resume-ats-optimizer`, `cover-letter-generator` — self-contained reference guides, `disable-model-invocation: true` |

No further delegation work is needed. All skills follow the policy/exec pattern: SKILL.md carries what must be true; `references/*.md` and `scripts/*.py` carry how to execute.

---

## Cluster 1 — `leo-core-plugin` (infrastructure + shared cross-role skills)

Role: infrastructure. Lives at `plugins/leo-core-plugin/skills/`

| SKILL.md name | Folder name | What it does (from SKILL.md description) |
|--------------|-------------|------------------------------------------|
| `leo-soft-skills-repo-concepts` | `leo-soft-skills-repo-concepts` | Repo-specific concept vocabulary (Base branch, Tracker, Typecheck command, policy keys). Never products. |
| `leo-product-eng-typescript-rules` | `leo-product-eng-typescript-rules` | TypeScript naming/typing: comments, naming data, constants, money, nullish, collections. |
| `leo-agent-behavior-rules` | `leo-agent-behavior-rules` | Agent working style: token discipline, request conduct, output format, subagents, scheduled work. |
| `leo-skill-discovery-installer` | `leo-skill-discovery-installer` | Find and install skills from open agent skills ecosystem (`npx skills`). |

Plus infrastructure folders (not skills): `hooks/`, `rules/`, `agents/`, `bin/`, `settings/`, `scripts/setup/prereqs/`, `biome-plugins/`, `evals/`.

---

## Cluster 2 — `leo-admin-commands` (user-only commands, `disable-model-invocation: true`)

Role: commands. Lives at `plugins/leo-admin-commands/commands/`

| SKILL.md name | Folder name | What it does |
|--------------|-------------|--------------|
| `leo-domain-dev-ex-add-skills-to-organization` | `leo-domain-dev-ex-add-skills-to-organization` | Add a coding rule as one bullet to a skill; dry-run, edit plugin + repo copy, never commits. |
| `leo-backport` | `leo-backport` | Back-port base branch into integration branch (real merge commit, temp worktree). |
| `leo-curate-wiki` | `leo-curate-wiki` | Curate LLM wiki from raw sources; propose changes for human approval, never auto-write. |
| `leo-domain-dev-ex-find-enforcement-opportunities` | `leo-domain-dev-ex-find-enforcement-opportunities` | Find skill rules a Grit lint rule or hook could enforce; report-only, writes nothing. |
| `leo-handoff` | `leo-handoff` | Write handoff note for human teammate taking over work; TL;DR, done, risks, open items, verify, gotchas. |
| `leo-hotfix` | `leo-hotfix` | Hotfix straight to base branch; branch from base, open draft PR, back-port. |
| `leo-product-eng-scaffold-backend-module` | `leo-product-eng-scaffold-backend-module` | Scaffold new backend module (gen:module) or event-sourced subdomain (gen:es-module). |
| `leo-pr-hygiene-gate` | `leo-pr-hygiene-gate` | Pre-PR hygiene gate: typecheck, lint, dead-code, git state, reviewer pass, PR body checks; report-only. |
| `leo-branch-promotion-pr` | `leo-branch-promotion-pr` | Open promotion draft PR between long-lived branches; changelog by tracker issue; verify release deploy. |
| `leo-ship-feature-pr-feature-pr` | `leo-ship-feature-pr-feature-pr` | Ship feature PR end to end: open PR, local gates, squash-merge, cleanup, back-port, promotion PR, tracker docs. |
| `leo-sst-stage-ops` | `leo-sst-stage-ops` | SST ops: remove CloudFormation export, fix missing/unbound secret, wipe SST stage. |
|| `leo-whats-next` | `leo-whats-next` | Report what's next: open PRs, runs, worktrees, rank at most 5 next actions, or print progress bar. |

---

## Cluster 3 — `leo-coder-skills` (all coding — backend, frontend, shared)

Role: coder. Lives at `plugins/leo-coder-skills/skills/`

### Backend coding

| SKILL.md name | Folder name | What it does |
|--------------|-------------|--------------|
| `leo-product-eng-serverless-backend` | `leo-product-eng-serverless-backend` | AWS Lambda entry points, SST stacks/env, Hono routes, DynamoDB repos. Backend glue rules. |
| `leo-product-eng-ddd-cqrs-backend` | `leo-product-eng-ddd-cqrs-backend` | DDD/CQRS/FCIS backend: module boundaries, aggregates, repos, DI, command/query handlers, engines. |
| `leo-debug-bug-fix-verification` | `leo-debug-bug-fix-verification` | Find root cause of bugs/failing tests, prove fix before claiming done. Falls back to systematic debugging. |
| `leo-persisted-schema-migration` | `leo-persisted-schema-migration` | Change persisted row shape, multi-PR safe deploy with heal/classify/close-out steps. |

### Frontend coding

| SKILL.md name | Folder name | What it does |
|--------------|-------------|--------------|
| `leo-product-eng-frontend-api-layer` | `leo-product-eng-frontend-api-layer` | TanStack Query hooks, cache keys, optimistic mutations, react-hook-form naming, frontend error reporting. |
| `leo-satellite-app-linking` | `leo-satellite-app-linking` | Link satellite app to main app: stage addresses, env, sign-in redirect, backend origin, hand-off link. |
| `leo-product-eng-react-component-rules` | `leo-product-eng-react-component-rules` | React 19 + TypeScript + Tailwind: components, pages, containers/presentational, forms, contexts, tokens. |
| `leo-product-eng-app-routing-rules` | `leo-product-eng-app-routing-rules` | Routing: TanStack Router route trees, layout guards, typed navigation, link wrapper, Next.js Pages Router. |
| `leo-agentic-manager-product-design-ui-copy-rules` | `leo-agentic-manager-product-design-ui-copy-rules` | Copy/i18n glossary, shadcn primitive wrappers, Italian copy. |
| `leo-product-eng-storybook-rules` | `leo-product-eng-storybook-rules` | Storybook stories, test providers, test copy assertions. |

### Shared coding

| SKILL.md name | Folder name | What it does |
|--------------|-------------|--------------|
| `leo-install-prerequisites` | `leo-install-prerequisites` | Install missing repo prerequisites from templates; list first, never overwrite. |
| `leo-product-eng-extract-components` | `leo-product-eng-extract-components` | Extract reusable components/leo-ui-designer tokens from app; setup new library or audit existing. |
| `leo-product-ux-research-create-tracker-issue` | `leo-product-ux-research-create-tracker-issue` | Author tracker issue in two parts (engineer + agent context); Linear MCP support. |
| `leo-start-dev-servers` | `leo-start-dev-servers` | Start dev servers and Storybook for a worktree; env files, preflight, port management. |
| `leo-product-eng-coding-principles` | `leo-product-eng-coding-principles` | OOP, architecture, simplicity, surgical-change rules. Design classes/layers, abstraction decisions. |
| `leo-git-flow-release` | `leo-git-flow-release` | Git branching, rebasing, force-push, PRs, releases, worktrees, consent for shared branches. |
| `leo-preflight-checks-checks` | `leo-preflight-checks-checks` | Report-only checks before tickets/hotfixes: overlap, base freshness, cloud account, ownership, tracker. |
| `leo-retarget-branch` | `leo-retarget-branch` | Rebase PR with other PRs stacked on it; retarget branch to another base; safe order, recovery. |
|| `leo-shared-superpowers-stand-ins` | `leo-shared-superpowers-stand-ins` | Stand-ins when superpowers skills absent: brainstorm, plans, implement, review, receive review, finish, write skills. |
| `leo-use-case-write-support-articles` | `leo-use-case-write-support-articles` | Write support-center articles for AI inbox deflection; evidence-based, one use case per article. |
| `leo-write-team-messages` | `leo-write-team-messages` | Draft team channel messages and email copy; no intro line, thread title format, no closing pleasantry. |
| `leo-product-eng-zod-schema-rules` | `leo-product-eng-zod-schema-rules` | Zod schema conventions: Base/Read pair, optional vs nullable, Required/Clearable/Stated split, command derivation. |

---

## Cluster 4 — `leo-designer-skills` (all leo-ui-designer)

Role: designer. Lives at `plugins/leo-designer-skills/skills/`

| SKILL.md name | Folder name | What it does |
|--------------|-------------|--------------|
| `leo-agentic-manager-product-design-canvas-spec` | `leo-agentic-manager-product-design-canvas-spec` | Design canvas component spec: slots, props, responsive behavior, variants, edge cases, accessibility. Outputs leo-ui-designer doc, never code. |
| `leo-agentic-manager-product-design-ui-motion-rules` | `leo-agentic-manager-product-design-ui-motion-rules` | UI animation and interaction feel: should-it-animate, easing/duration, component details, performance, reduced motion. |
| `leo-agentic-manager-product-design-reviewer-critique-review` | `leo-agentic-manager-product-design-reviewer-critique-review` | Design review/critique/UI QA: three lenses (rendered, usability, code), scoring, P0/P1/P2/P3 severity, fix loop. |
| `leo-agentic-manager-product-design-user-journey-flow-design` | `leo-agentic-manager-product-design-user-journey-flow-design` | Design interaction flow spec: trigger, states, transitions, edge cases, completion, accessibility. Outputs flow spec, never code. |
| `leo-agentic-manager-product-design-ui-prototype-design` | `leo-agentic-manager-product-design-ui-prototype-design` | Prototype feature as canvas artifact for team alignment; extract requirements, resolve contradictions, grill, anchor on leo-ui-designer system. |
| `leo-agentic-manager-product-design-ux-rules` | `leo-agentic-manager-product-design-ux-rules` | UX interaction standards: entity lists, empty states, destructive actions, forms/validation, gated actions, scroll-spy, leo-ui-designer taste. |

---

## Cluster 5 — `leo-reviewer-skills` (all reviewer/audit)

Role: reviewer. Lives at `plugins/leo-reviewer-skills/skills/`

| SKILL.md name | Folder name | What it does |
|--------------|-------------|--------------|
| `leo-product-eng-reviewer-convention-audit` | `leo-product-eng-reviewer-convention-audit` | Audit git diff against committed conventions; report violations as file:line with suggested fix. |
| `leo-domain-dev-ex-declutter-cleanup` | `leo-domain-dev-ex-declutter-cleanup` | Repo hygiene: branches/worktrees, dead code/deps, stale comments, Claude setup + memory. |
| `leo-ci-failure-fixing` | `leo-ci-failure-fixing` | Diagnose and fix red CI in parallel; root-cause every failure, fix only new failures, verify on CI only. |
| `leo-product-eng-reviewer-frontend-load-speed` | `leo-product-eng-reviewer-frontend-load-speed` | Frontend perceived speed: loading states, prefetching, optimistic updates, server data flow. |
| `leo-monorepo-health-check` | `leo-monorepo-health-check` | Monorepo health: typechecking, dependency resolution, lockfile conflicts, workspace exports, Biome/Grit cost. |
| `leo-test-suite-audit` | `leo-test-suite-audit` | Audit test suite: strategy, CI speed, flaky tests, import-time slowness, UI/e2e corpus scoring. |
| `leo-test-architecture-rules` | `leo-test-architecture-rules` | Write/review tests: layer rules (static→unit→UI), e2e run policy, result-over-interaction, mocks/seams. |
| `leo-analytics-tracking-audit` | `leo-analytics-tracking-audit` | Product analytics tracking: plan (questions→events), implement (fire through hook), audit (scorecard 0-10). |

---

## Cluster 6 — `leo-orchestrator-skills` (all orchestration/planning)

Role: orchestrator. Lives at `plugins/leo-orchestrator-skills/skills/`

| SKILL.md name | Folder name | What it does |
|--------------|-------------|--------------|
| `leo-product-ux-research-prd-to-tracker-work` | `leo-product-ux-research-prd-to-tracker-work` | Turn PRD page into tracker milestones/issues; triage project issues against page version; build handoff. |
| `leo-product-ux-research-idea-to-prd` | `leo-product-ux-research-idea-to-prd` | Turn product/marketing idea into PRD page with decisions tab; spec, code grounding, research, decide, communicate. |
| `leo-orchestrator-playbook-steps-steps` | `leo-orchestrator-playbook-steps-steps` | Long steps the orchestrator agent points to: tier L, e2e, CI, git, agent budget, review, tiers, plan-route-brief. |
| `leo-orchestrator-sync-personal-personal` | `leo-orchestrator-sync-personal-personal` | Layer personal orchestrator on a repo's orchestrator; find conflicts, ask resolution, save answers. |
| `leo-dev-ex-skill-policy-exec-refactor` | `leo-dev-ex-skill-policy-exec-refactor` | Refactor skills into policy/exec pattern: SKILL.md = policy, references/scripts = mechanics. Corpus audit, script extraction plan, refactor execution. |
| `leo-product-eng-coder-spec-driven` | `leo-product-eng-coder-spec-driven` | Spec-driven development process for coder agents: brief, research, scope, red-first, verification, git, report. |

---

## Cluster 7 — `leo-maintainer-skills` (maintainer/triage)

Role: maintainer. Lives at `plugins/leo-maintainer-skills/skills/`

| SKILL.md name | Folder name | What it does |
|--------------|-------------|--------------|
| `leo-use-case-prod-error-triage` | `leo-use-case-prod-error-triage` | Triaging prod error-monitoring issues; root-cause findings, umbrella PR with sub-PRs per fix. |
| `leo-use-case-nonprod-error-triage` | `leo-use-case-nonprod-error-triage` | Triaging non-prod error-monitoring issues (staging, dev, personal); grouped by stage then category. |

---

## Migration plan (11 steps)

1. Rename `plugins/leo-core-plugin/` → `plugins/leo-core-plugin/`; patch its `plugin.json` name field.
2. Rename `plugins/leo-admin-commands/` → `plugins/leo-admin-commands/`; patch its `plugin.json` name field.
3. Merge `plugins/leo-coder-skills/`, `plugins/leo-coder-skills/`, `plugins/leo-coder-skills/` → `plugins/leo-coder-skills/`.
4. Merge `plugins/leo-designer-skills/`, `plugins/leo-designer-skills/` → `plugins/leo-designer-skills/`.
5. Rename all skill folders per the proposed-name tables above (`git mv`).
6. Patch each `SKILL.md` frontmatter `name:` field to match its new folder name.
7. Patch all cross-references between skills to use new names.
8. Update `.claude-plugin/marketplace.json` with all 8 plugin entries.
9. Update `tests/lib.sh` (`ROOT`, `SKILL_PLUGINS`, `sk()` helper).
10. Run `bash tests/run.sh` — all green.
11. Commit and push.

**7 clusters total.** Under the 20 cap, biased towards minimum. Skill names are human-descriptive (tell a human what the skill does). **IMPLEMENTATION COMPLETE** — all 11 migration steps executed, all skill-related tests pass, committed.

---

## Plugin: `leo-domain-product-research`

**6 skill(s):**

- [`leo-create-tracker-issue`](skills/leo-create-tracker-issue.md)
- [`leo-email-practices`](skills/leo-email-practices.md)
- [`leo-init-product-context`](skills/leo-init-product-context.md)
- [`leo-plg`](skills/leo-plg.md)
- [`leo-reviewing`](skills/leo-reviewing.md)
- [`leo-site-ui-refresh`](skills/leo-site-ui-refresh.md)
