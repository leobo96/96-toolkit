# Plugin reorganization plan

## Plugin reorganization plan

> **Superseded (historical):** written before the 13-plugin layout (`registry`, `shared`, `ctpo` and others). Plugin names below may be old; see ARCHITECTURE.md and `plugins/registry/skills/registry/references/modules.md` for the current state.

# Plugin Reorganization Plan — Role-Based Structure

## Goal

Reorganize `96-toolkit` into plugins that mirror real company roles. Every skill carries the name of its plugin (`[plugin]-[skill]`; product skills prefixed `product-[role]-`), lives in exactly one plugin, and there are no symlinks or duplicates. Reviewer roles (eng-reviewer, ui-designer-reviewer) check that conventions are respected; PM and head-of-product impersonate all roles.

## Plugin directory structure

| Plugin | Real-world role | Folder |
|---|---|---|
| product | Product team (separate agents; PM impersonates all) | `plugins/agentic-manager-product/` |
| qa | Independent QA | `plugins/agentic-qa/` |
| platform | Platform / DevOps (release manager: promotion to prod, ship PRs, CI/CD) | `plugins/agentic-platform/` |
| dev-ex | DevEx | `plugins/dev-ex/` |
| prod-ops | Product Ops / SRE | `plugins/application/` |
| ctpo | Tech Lead / EM (org-wide orchestrator) | `plugins/ctpo/` |
| soft-skills | Soft skills (outside role hierarchy, every agent relies on them) | `plugins/soft-skills/` |
|| constitution | Cross-cutting infrastructure | `plugins/constitution/` |
||| librarian | Librarian (docs governance: raw_sources as source of truth, wiki curation reads from raw_sources) | `plugins/agentic-librarian/` |
||| admin-commands | User-only commands (`disable-model-invocation: true`) | `plugins/admin-commands/` |

Deleted or emptied: `orchestrator-review`, `orchestrator-plan` (replaced by `ctpo`), `product-code`, `product-ideate`, `product-design-ui`.

## Roles inside product

| Role | Agent file |
|---|---|
| ux-researcher | `plugins/agentic-manager-product/agents/ux-researcher.md` |
| ui-designer | `plugins/agentic-manager-product/agents/ui-designer.md` |
| ui-designer-reviewer | `plugins/agentic-manager-product/agents/ui-designer-reviewer.md` |
| eng | `plugins/agentic-manager-product/agents/eng.md` |
| eng-reviewer | `plugins/agentic-manager-product/agents/eng-reviewer.md` |
| head-of-product | `plugins/agentic-manager-product/agents/head-of-product.md` (impersonates ux-researcher, ui-designer, ui-designer-reviewer, eng, eng-reviewer) |

## Skill rename mapping

| From | To |
|---|---|
| product-idea-to-prd | product-ux-research-idea-to-prd |
| use-case-prd-to-tracker-work | product-ux-research-prd-to-tracker-work |
| create-tracker-issue | product-ux-research-create-tracker-issue |
| design-canvas-spec | agentic-manager-product-design-canvas-spec |
| ui-motion-rules | agentic-manager-product-design-ui-motion-rules |
| ui-prototype-design | agentic-manager-product-design-ui-prototype-design |
| user-journey-flow-design | agentic-manager-product-design-user-journey-flow-design |
| ux-rules | agentic-manager-product-design-ux-rules |
| design-critique-review | agentic-manager-product-design-reviewer-critique-review |
| coder-spec-driven | product-eng-coder-spec-driven |
| ddd-cqrs-backend | product-eng-ddd-cqrs-backend |
| serverless-backend | product-eng-serverless-backend |
| frontend-api-layer | product-eng-frontend-api-layer |
| react-component-rules | product-eng-react-component-rules |
| app-routing-rules | product-eng-app-routing-rules |
| typescript-rules | product-eng-typescript-rules |
| zod-schema-rules | product-eng-zod-schema-rules |
| coding-principles | product-eng-coding-principles |
| scaffold-backend-module | product-eng-scaffold-backend-module |
| extract-components | product-eng-extract-components |
| satellite-app-handoff | satellite-app-linking |
| ci-failure-fixing | ci-failure-fixing |
| preflight-checks | preflight-checks |
| pr-hygiene-gate | pr-hygiene-gate |
| convention-audit | product-eng-reviewer-convention-audit |
| frontend-load-speed | product-eng-reviewer-frontend-load-speed |
| debug-bug-fix-verification | debug-bug-fix-verification |
| test-architecture-rules | test-architecture-rules |
| test-suite-audit | test-suite-audit |
| ship | ship |
| promote | promote |
| git-flow-release | git-flow-release |
| backport | backport |
| retarget-branch | retarget-branch |
| persisted-schema-migration | persisted-schema-migration |
| sst-stage-ops | sst-stage-ops |
| add-rule | domain-dev-ex-add-skills-to-organization |
| find-enforcement-opportunities | domain-dev-ex-find-enforcement-opportunities |
| add-skills-to-organization | domain-dev-ex-add-skills-to-organization |
| session-prompt-audit | domain-dev-ex-session-prompt-audit |
| monorepo-health-check | monorepo-health-check |
| domain-dev-ex-declutter-cleanup | domain-dev-ex-declutter-cleanup |
| analytics-tracking-audit | analytics-tracking-audit |
| hotfix | hotfix |
| use-case-prod-error-triage | use-case-prod-error-triage |
| use-case-nonprod-error-triage | use-case-nonprod-error-triage |
| triage-dependabot | use-case-triage-dependabot |
| use-case-write-support-articles | use-case-write-support-articles |
| orchestrator-playbook-steps | ctpo-manager-playbook |
| orchestrator-sync-personal | ctpo-manager-onboard |
| skill-policy-exec-refactor | dev-ex-skill-policy-exec-refactor |
| soft-skills-repo-concepts | constitution |
| agent-behavior-rules | constitution-agent-behavior-rules |
| engineer-roles | constitution-engineer-roles |
| superpowers-stand-ins | constitution-superpowers-stand-ins |

`command-to-skill-alias` stays in `dev-ex` (not renamed).

## What to touch per skill rename

1. `git mv` the skill directory to its new name.
2. Patch `SKILL.md` frontmatter `name:` field to the new name.
3. Patch `description:` line to reflect the new plugin/role.
4. Update all internal references to the old skill name (`references/`, alias files under `plugins/admin-commands/commands/`, agent files that reference the skill).

## Global files updated

- `.claude-plugin/marketplace.json` — plugin list and descriptions
- `scripts/create_manifests.py` — plugin entries (regenerates `plugins/*/.claude-plugin/plugin.json`)
- `tests/lib.sh` — `SKILL_PLUGINS` array
- `docs/raw_sources/plugin-reorganization-plan.md` — this file (skill → plugin mapping table)
- `docs/raw_sources/skills.md` — skill phase groups and role annotations; every skill name listed
- Agent files — `plugins/ctpo/agents/ctpo.md` (was `orchestrator-plan.md`), new `plugins/agentic-manager-product/agents/{ux-researcher,ui-designer,ui-designer-reviewer,eng,eng-reviewer,head-of-product}.md`
- Shared-command alias files under `plugins/admin-commands/commands/`

## Verification

Run `bash tests/run.sh` — only pre-existing failures allowed (`coder-build` name mismatch, `BIOME` unbound). No new failures.

## Constraint verification

- [x] No symlinks
- [x] No duplication — each skill in exactly one plugin
- [x] Reviewer checks conventions are respected (eng-reviewer: convention audit + frontend load speed; ui-designer-reviewer: ui-designer critique)
- [x] PM and head-of-product impersonate all product roles


## Reorganization proposal

> **Superseded (historical):** written before the 13-plugin layout (`registry`, `shared`, `ctpo` and others). Plugin names below may be old; see ARCHITECTURE.md and `plugins/registry/skills/registry/references/modules.md` for the current state.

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

## Cluster 1 — `core-plugin` (infrastructure + shared cross-role skills)

Role: infrastructure. Lives at `plugins/core-plugin/skills/`

| SKILL.md name | Folder name | What it does (from SKILL.md description) |
|--------------|-------------|------------------------------------------|
| `soft-skills-repo-concepts` | `soft-skills-repo-concepts` | Repo-specific concept vocabulary (Base branch, Tracker, Typecheck command, policy keys). Never products. |
| `product-eng-typescript-rules` | `product-eng-typescript-rules` | TypeScript naming/typing: comments, naming data, constants, money, nullish, collections. |
| `agent-behavior-rules` | `agent-behavior-rules` | Agent working style: token discipline, request conduct, output format, subagents, scheduled work. |
| `skill-discovery-installer` | `skill-discovery-installer` | Find and install skills from open agent skills ecosystem (`npx skills`). |

Plus infrastructure folders (not skills): `hooks/`, `rules/`, `agents/`, `bin/`, `settings/`, `scripts/setup/prereqs/`, `biome-plugins/`, `evals/`.

---

## Cluster 2 — `admin-commands` (user-only commands, `disable-model-invocation: true`)

Role: commands. Lives at `plugins/admin-commands/commands/`

| SKILL.md name | Folder name | What it does |
|--------------|-------------|--------------|
| `domain-dev-ex-add-skills-to-organization` | `domain-dev-ex-add-skills-to-organization` | Add a coding rule as one bullet to a skill; dry-run, edit plugin + repo copy, never commits. |
| `backport` | `backport` | Back-port base branch into integration branch (real merge commit, temp worktree). |
| `curate-wiki` | `curate-wiki` | Curate LLM wiki from raw sources; propose changes for human approval, never auto-write. |
| `domain-dev-ex-find-enforcement-opportunities` | `domain-dev-ex-find-enforcement-opportunities` | Find skill rules a Grit lint rule or hook could enforce; report-only, writes nothing. |
| `handoff` | `handoff` | Write handoff note for human teammate taking over work; TL;DR, done, risks, open items, verify, gotchas. |
| `hotfix` | `hotfix` | Hotfix straight to base branch; branch from base, open draft PR, back-port. |
| `product-eng-scaffold-backend-module` | `product-eng-scaffold-backend-module` | Scaffold new backend module (gen:module) or event-sourced subdomain (gen:es-module). |
| `pr-hygiene-gate` | `pr-hygiene-gate` | Pre-PR hygiene gate: typecheck, lint, dead-code, git state, reviewer pass, PR body checks; report-only. |
| `branch-promotion-pr` | `branch-promotion-pr` | Open promotion draft PR between long-lived branches; changelog by tracker issue; verify release deploy. |
| `ship-feature-pr-feature-pr` | `ship-feature-pr-feature-pr` | Ship feature PR end to end: open PR, local gates, squash-merge, cleanup, back-port, promotion PR, tracker docs. |
| `sst-stage-ops` | `sst-stage-ops` | SST ops: remove CloudFormation export, fix missing/unbound secret, wipe SST stage. |
|| `whats-next` | `whats-next` | Report what's next: open PRs, runs, worktrees, rank at most 5 next actions, or print progress bar. |

---

## Cluster 3 — `coder-skills` (all coding — backend, frontend, shared)

Role: coder. Lives at `plugins/coder-skills/skills/`

### Backend coding

| SKILL.md name | Folder name | What it does |
|--------------|-------------|--------------|
| `product-eng-serverless-backend` | `product-eng-serverless-backend` | AWS Lambda entry points, SST stacks/env, Hono routes, DynamoDB repos. Backend glue rules. |
| `product-eng-ddd-cqrs-backend` | `product-eng-ddd-cqrs-backend` | DDD/CQRS/FCIS backend: module boundaries, aggregates, repos, DI, command/query handlers, engines. |
| `debug-bug-fix-verification` | `debug-bug-fix-verification` | Find root cause of bugs/failing tests, prove fix before claiming done. Falls back to systematic debugging. |
| `persisted-schema-migration` | `persisted-schema-migration` | Change persisted row shape, multi-PR safe deploy with heal/classify/close-out steps. |

### Frontend coding

| SKILL.md name | Folder name | What it does |
|--------------|-------------|--------------|
| `product-eng-frontend-api-layer` | `product-eng-frontend-api-layer` | TanStack Query hooks, cache keys, optimistic mutations, react-hook-form naming, frontend error reporting. |
| `satellite-app-linking` | `satellite-app-linking` | Link satellite app to main app: stage addresses, env, sign-in redirect, backend origin, hand-off link. |
| `product-eng-react-component-rules` | `product-eng-react-component-rules` | React 19 + TypeScript + Tailwind: components, pages, containers/presentational, forms, contexts, tokens. |
| `product-eng-app-routing-rules` | `product-eng-app-routing-rules` | Routing: TanStack Router route trees, layout guards, typed navigation, link wrapper, Next.js Pages Router. |
| `agentic-manager-product-design-ui-copy-rules` | `agentic-manager-product-design-ui-copy-rules` | Copy/i18n glossary, shadcn primitive wrappers, Italian copy. |
| `product-eng-storybook-rules` | `product-eng-storybook-rules` | Storybook stories, test providers, test copy assertions. |

### Shared coding

| SKILL.md name | Folder name | What it does |
|--------------|-------------|--------------|
| `install-prerequisites` | `install-prerequisites` | Install missing repo prerequisites from templates; list first, never overwrite. |
| `product-eng-extract-components` | `product-eng-extract-components` | Extract reusable components/ui-designer tokens from app; setup new library or audit existing. |
| `product-ux-research-create-tracker-issue` | `product-ux-research-create-tracker-issue` | Author tracker issue in two parts (engineer + agent context); Linear MCP support. |
| `start-dev-servers` | `start-dev-servers` | Start dev servers and Storybook for a worktree; env files, preflight, port management. |
| `product-eng-coding-principles` | `product-eng-coding-principles` | OOP, architecture, simplicity, surgical-change rules. Design classes/layers, abstraction decisions. |
| `git-flow-release` | `git-flow-release` | Git branching, rebasing, force-push, PRs, releases, worktrees, consent for shared branches. |
| `preflight-checks-checks` | `preflight-checks-checks` | Report-only checks before tickets/hotfixes: overlap, base freshness, cloud account, ownership, tracker. |
| `retarget-branch` | `retarget-branch` | Rebase PR with other PRs stacked on it; retarget branch to another base; safe order, recovery. |
|| `shared-superpowers-stand-ins` | `shared-superpowers-stand-ins` | Stand-ins when superpowers skills absent: brainstorm, plans, implement, review, receive review, finish, write skills. |
| `use-case-write-support-articles` | `use-case-write-support-articles` | Write support-center articles for AI inbox deflection; evidence-based, one use case per article. |
| `write-team-messages` | `write-team-messages` | Draft team channel messages and email copy; no intro line, thread title format, no closing pleasantry. |
| `product-eng-zod-schema-rules` | `product-eng-zod-schema-rules` | Zod schema conventions: Base/Read pair, optional vs nullable, Required/Clearable/Stated split, command derivation. |

---

## Cluster 4 — `designer-skills` (all ui-designer)

Role: designer. Lives at `plugins/designer-skills/skills/`

| SKILL.md name | Folder name | What it does |
|--------------|-------------|--------------|
| `agentic-manager-product-design-canvas-spec` | `agentic-manager-product-design-canvas-spec` | Design canvas component spec: slots, props, responsive behavior, variants, edge cases, accessibility. Outputs ui-designer doc, never code. |
| `agentic-manager-product-design-ui-motion-rules` | `agentic-manager-product-design-ui-motion-rules` | UI animation and interaction feel: should-it-animate, easing/duration, component details, performance, reduced motion. |
| `agentic-manager-product-design-reviewer-critique-review` | `agentic-manager-product-design-reviewer-critique-review` | Design review/critique/UI QA: three lenses (rendered, usability, code), scoring, P0/P1/P2/P3 severity, fix loop. |
| `agentic-manager-product-design-user-journey-flow-design` | `agentic-manager-product-design-user-journey-flow-design` | Design interaction flow spec: trigger, states, transitions, edge cases, completion, accessibility. Outputs flow spec, never code. |
| `agentic-manager-product-design-ui-prototype-design` | `agentic-manager-product-design-ui-prototype-design` | Prototype feature as canvas artifact for team alignment; extract requirements, resolve contradictions, grill, anchor on ui-designer system. |
| `agentic-manager-product-design-ux-rules` | `agentic-manager-product-design-ux-rules` | UX interaction standards: entity lists, empty states, destructive actions, forms/validation, gated actions, scroll-spy, ui-designer taste. |

---

## Cluster 5 — `reviewer-skills` (all reviewer/audit)

Role: reviewer. Lives at `plugins/reviewer-skills/skills/`

| SKILL.md name | Folder name | What it does |
|--------------|-------------|--------------|
| `product-eng-reviewer-convention-audit` | `product-eng-reviewer-convention-audit` | Audit git diff against committed conventions; report violations as file:line with suggested fix. |
| `domain-dev-ex-declutter-cleanup` | `domain-dev-ex-declutter-cleanup` | Repo hygiene: branches/worktrees, dead code/deps, stale comments, Claude setup + memory. |
| `ci-failure-fixing` | `ci-failure-fixing` | Diagnose and fix red CI in parallel; root-cause every failure, fix only new failures, verify on CI only. |
| `product-eng-reviewer-frontend-load-speed` | `product-eng-reviewer-frontend-load-speed` | Frontend perceived speed: loading states, prefetching, optimistic updates, server data flow. |
| `monorepo-health-check` | `monorepo-health-check` | Monorepo health: typechecking, dependency resolution, lockfile conflicts, workspace exports, Biome/Grit cost. |
| `test-suite-audit` | `test-suite-audit` | Audit test suite: strategy, CI speed, flaky tests, import-time slowness, UI/e2e corpus scoring. |
| `test-architecture-rules` | `test-architecture-rules` | Write/review tests: layer rules (static→unit→UI), e2e run policy, result-over-interaction, mocks/seams. |
| `analytics-tracking-audit` | `analytics-tracking-audit` | Product analytics tracking: plan (questions→events), implement (fire through hook), audit (scorecard 0-10). |

---

## Cluster 6 — `orchestrator-skills` (all orchestration/planning)

Role: orchestrator. Lives at `plugins/orchestrator-skills/skills/`

| SKILL.md name | Folder name | What it does |
|--------------|-------------|--------------|
| `product-ux-research-prd-to-tracker-work` | `product-ux-research-prd-to-tracker-work` | Turn PRD page into tracker milestones/issues; triage project issues against page version; build handoff. |
| `product-ux-research-idea-to-prd` | `product-ux-research-idea-to-prd` | Turn product/marketing idea into PRD page with decisions tab; spec, code grounding, research, decide, communicate. |
| `orchestrator-playbook-steps-steps` | `orchestrator-playbook-steps-steps` | Long steps the orchestrator agent points to: tier L, e2e, CI, git, agent budget, review, tiers, plan-route-brief. |
| `orchestrator-sync-personal-personal` | `orchestrator-sync-personal-personal` | Layer personal orchestrator on a repo's orchestrator; find conflicts, ask resolution, save answers. |
| `dev-ex-skill-policy-exec-refactor` | `dev-ex-skill-policy-exec-refactor` | Refactor skills into policy/exec pattern: SKILL.md = policy, references/scripts = mechanics. Corpus audit, script extraction plan, refactor execution. |
| `product-eng-coder-spec-driven` | `product-eng-coder-spec-driven` | Spec-driven development process for coder agents: brief, research, scope, red-first, verification, git, report. |

---

## Cluster 7 — `maintainer-skills` (maintainer/triage)

Role: maintainer. Lives at `plugins/maintainer-skills/skills/`

| SKILL.md name | Folder name | What it does |
|--------------|-------------|--------------|
| `use-case-prod-error-triage` | `use-case-prod-error-triage` | Triaging prod error-monitoring issues; root-cause findings, umbrella PR with sub-PRs per fix. |
| `use-case-nonprod-error-triage` | `use-case-nonprod-error-triage` | Triaging non-prod error-monitoring issues (staging, dev, personal); grouped by stage then category. |

---

## Migration plan (11 steps)

1. Rename `plugins/core-plugin/` → `plugins/core-plugin/`; patch its `plugin.json` name field.
2. Rename `plugins/admin-commands/` → `plugins/admin-commands/`; patch its `plugin.json` name field.
3. Merge `plugins/coder-skills/`, `plugins/coder-skills/`, `plugins/coder-skills/` → `plugins/coder-skills/`.
4. Merge `plugins/designer-skills/`, `plugins/designer-skills/` → `plugins/designer-skills/`.
5. Rename all skill folders per the proposed-name tables above (`git mv`).
6. Patch each `SKILL.md` frontmatter `name:` field to match its new folder name.
7. Patch all cross-references between skills to use new names.
8. Update `.claude-plugin/marketplace.json` with all 8 plugin entries.
9. Update `tests/lib.sh` (`ROOT`, `SKILL_PLUGINS`, `sk()` helper).
10. Run `bash tests/run.sh` — all green.
11. Commit and push.

**7 clusters total.** Under the 20 cap, biased towards minimum. Skill names are human-descriptive (tell a human what the skill does). **IMPLEMENTATION COMPLETE** — all 11 migration steps executed, all skill-related tests pass, committed.

---

## Plugin: `product-research`

**6 skill(s):**

- [`create-tracker-issue`](skills/create-tracker-issue.md)
- [`email-practices`](skills/email-practices.md)
- [`init-product-context`](skills/init-product-context.md)
- [`plg`](skills/plg.md)
- [`reviewing`](skills/reviewing.md)
- [`site-ui-refresh`](skills/site-ui-refresh.md)
