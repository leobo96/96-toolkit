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
| `leo-shared-repo-concepts` | `leo-shared-repo-concepts` | Repo-specific concept vocabulary (Base branch, Tracker, Typecheck command, policy keys). Never products. |
| `leo-agentic-manager-product-eng-typescript-rules` | `leo-agentic-manager-product-eng-typescript-rules` | TypeScript naming/typing: comments, naming data, constants, money, nullish, collections. |
| `leo-repo-management-agent-behavior-rules` | `leo-repo-management-agent-behavior-rules` | Agent working style: token discipline, request conduct, output format, subagents, scheduled work. |
| `leo-skill-discovery-installer` | `leo-skill-discovery-installer` | Find and install skills from open agent skills ecosystem (`npx skills`). |

Plus infrastructure folders (not skills): `hooks/`, `rules/`, `agents/`, `bin/`, `settings/`, `scripts/setup/prereqs/`, `biome-plugins/`, `evals/`.

---

## Cluster 2 — `leo-admin-commands` (user-only commands, `disable-model-invocation: true`)

Role: commands. Lives at `plugins/leo-admin-commands/commands/`

| SKILL.md name | Folder name | What it does |
|--------------|-------------|--------------|
| `leo-repo-dev-ex-add-skills-to-organization` | `leo-repo-dev-ex-add-skills-to-organization` | Add a coding rule as one bullet to a skill; dry-run, edit plugin + repo copy, never commits. |
| `leo-agentic-platform-backport` | `leo-agentic-platform-backport` | Back-port base branch into integration branch (real merge commit, temp worktree). |
| `leo-agentic-librarian-curate-wiki` | `leo-agentic-librarian-curate-wiki` | Curate LLM wiki from raw sources; propose changes for human approval, never auto-write. |
| `leo-repo-dev-ex-find-enforcement-opportunities` | `leo-repo-dev-ex-find-enforcement-opportunities` | Find skill rules a Grit lint rule or hook could enforce; report-only, writes nothing. |
| `leo-repo-shared-handoff` | `leo-repo-shared-handoff` | Write handoff note for human teammate taking over work; TL;DR, done, risks, open items, verify, gotchas. |
| `leo-agentic-platform-hotfix` | `leo-agentic-platform-hotfix` | Hotfix straight to base branch; branch from base, open draft PR, back-port. |
| `leo-product-eng-scaffold-backend-module` | `leo-product-eng-scaffold-backend-module` | Scaffold new backend module (gen:module) or event-sourced subdomain (gen:es-module). |
| `leo-agentic-platform-pr-hygiene-gate` | `leo-agentic-platform-pr-hygiene-gate` | Pre-PR hygiene gate: typecheck, lint, dead-code, git state, reviewer pass, PR body checks; report-only. |
| `leo-branch-promotion-pr` | `leo-branch-promotion-pr` | Open promotion draft PR between long-lived branches; changelog by tracker issue; verify release deploy. |
| `leo-ship-feature-pr-feature-pr` | `leo-ship-feature-pr-feature-pr` | Ship feature PR end to end: open PR, local gates, squash-merge, cleanup, back-port, promotion PR, tracker docs. |
| `leo-agentic-platform-sst-stage-ops` | `leo-agentic-platform-sst-stage-ops` | SST ops: remove CloudFormation export, fix missing/unbound secret, wipe SST stage. |
|| `leo-repo-shared-whats-next` | `leo-repo-shared-whats-next` | Report what's next: open PRs, runs, worktrees, rank at most 5 next actions, or print progress bar. |

---

## Cluster 3 — `leo-coder-skills` (all coding — backend, frontend, shared)

Role: coder. Lives at `plugins/leo-coder-skills/skills/`

### Backend coding

| SKILL.md name | Folder name | What it does |
|--------------|-------------|--------------|
| `leo-agentic-manager-product-eng-serverless-backend` | `leo-agentic-manager-product-eng-serverless-backend` | AWS Lambda entry points, SST stacks/env, Hono routes, DynamoDB repos. Backend glue rules. |
| `leo-agentic-manager-product-eng-ddd-cqrs-backend` | `leo-agentic-manager-product-eng-ddd-cqrs-backend` | DDD/CQRS/FCIS backend: module boundaries, aggregates, repos, DI, command/query handlers, engines. |
| `leo-agentic-qa-debug-bug-fix-verification` | `leo-agentic-qa-debug-bug-fix-verification` | Find root cause of bugs/failing tests, prove fix before claiming done. Falls back to systematic debugging. |
| `leo-agentic-platform-persisted-schema-migration` | `leo-agentic-platform-persisted-schema-migration` | Change persisted row shape, multi-PR safe deploy with heal/classify/close-out steps. |

### Frontend coding

| SKILL.md name | Folder name | What it does |
|--------------|-------------|--------------|
| `leo-agentic-manager-product-eng-frontend-api-layer` | `leo-agentic-manager-product-eng-frontend-api-layer` | TanStack Query hooks, cache keys, optimistic mutations, react-hook-form naming, frontend error reporting. |
| `leo-agentic-platform-satellite-app-linking` | `leo-agentic-platform-satellite-app-linking` | Link satellite app to main app: stage addresses, env, sign-in redirect, backend origin, hand-off link. |
| `leo-agentic-manager-product-eng-react-component-rules` | `leo-agentic-manager-product-eng-react-component-rules` | React 19 + TypeScript + Tailwind: components, pages, containers/presentational, forms, contexts, tokens. |
| `leo-agentic-manager-product-eng-app-routing-rules` | `leo-agentic-manager-product-eng-app-routing-rules` | Routing: TanStack Router route trees, layout guards, typed navigation, link wrapper, Next.js Pages Router. |
| `leo-agentic-manager-product-design-ui-copy-rules` | `leo-agentic-manager-product-design-ui-copy-rules` | Copy/i18n glossary, shadcn primitive wrappers, Italian copy. |
| `leo-agentic-manager-product-eng-storybook-rules` | `leo-agentic-manager-product-eng-storybook-rules` | Storybook stories, test providers, test copy assertions. |

### Shared coding

| SKILL.md name | Folder name | What it does |
|--------------|-------------|--------------|
| `leo-install-prerequisites` | `leo-install-prerequisites` | Install missing repo prerequisites from templates; list first, never overwrite. |
| `leo-agentic-manager-product-eng-extract-components` | `leo-agentic-manager-product-eng-extract-components` | Extract reusable components/leo-ui-designer tokens from app; setup new library or audit existing. |
| `leo-agentic-manager-product-product-ux-research-create-tracker-issue` | `leo-agentic-manager-product-product-ux-research-create-tracker-issue` | Author tracker issue in two parts (engineer + agent context); Linear MCP support. |
| `leo-start-dev-servers` | `leo-start-dev-servers` | Start dev servers and Storybook for a worktree; env files, preflight, port management. |
| `leo-agentic-manager-product-eng-coding-principles` | `leo-agentic-manager-product-eng-coding-principles` | OOP, architecture, simplicity, surgical-change rules. Design classes/layers, abstraction decisions. |
| `leo-agentic-platform-git-flow-release` | `leo-agentic-platform-git-flow-release` | Git branching, rebasing, force-push, PRs, releases, worktrees, consent for shared branches. |
| `leo-preflight-checks-checks` | `leo-preflight-checks-checks` | Report-only checks before tickets/hotfixes: overlap, base freshness, cloud account, ownership, tracker. |
| `leo-agentic-platform-retarget-branch` | `leo-agentic-platform-retarget-branch` | Rebase PR with other PRs stacked on it; retarget branch to another base; safe order, recovery. |
|| `leo-shared-superpowers-stand-ins` | `leo-shared-superpowers-stand-ins` | Stand-ins when superpowers skills absent: brainstorm, plans, implement, review, receive review, finish, write skills. |
| `leo-repo-prod-ops-write-support-articles` | `leo-repo-prod-ops-write-support-articles` | Write support-center articles for AI inbox deflection; evidence-based, one use case per article. |
| `leo-repo-shared-write-team-messages` | `leo-repo-shared-write-team-messages` | Draft team channel messages and email copy; no intro line, thread title format, no closing pleasantry. |
| `leo-agentic-manager-product-eng-zod-schema-rules` | `leo-agentic-manager-product-eng-zod-schema-rules` | Zod schema conventions: Base/Read pair, optional vs nullable, Required/Clearable/Stated split, command derivation. |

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
| `leo-agentic-manager-product-eng-reviewer-convention-audit` | `leo-agentic-manager-product-eng-reviewer-convention-audit` | Audit git diff against committed conventions; report violations as file:line with suggested fix. |
| `leo-repo-dev-ex-repo-declutter-cleanup` | `leo-repo-dev-ex-repo-declutter-cleanup` | Repo hygiene: branches/worktrees, dead code/deps, stale comments, Claude setup + memory. |
| `leo-agentic-qa-ci-failure-fixer` | `leo-agentic-qa-ci-failure-fixer` | Diagnose and fix red CI in parallel; root-cause every failure, fix only new failures, verify on CI only. |
| `leo-agentic-manager-product-eng-reviewer-frontend-load-speed` | `leo-agentic-manager-product-eng-reviewer-frontend-load-speed` | Frontend perceived speed: loading states, prefetching, optimistic updates, server data flow. |
| `leo-repo-dev-ex-monorepo-health-check` | `leo-repo-dev-ex-monorepo-health-check` | Monorepo health: typechecking, dependency resolution, lockfile conflicts, workspace exports, Biome/Grit cost. |
| `leo-agentic-qa-test-suite-audit` | `leo-agentic-qa-test-suite-audit` | Audit test suite: strategy, CI speed, flaky tests, import-time slowness, UI/e2e corpus scoring. |
| `leo-agentic-qa-test-architecture-rules` | `leo-agentic-qa-test-architecture-rules` | Write/review tests: layer rules (static→unit→UI), e2e run policy, result-over-interaction, mocks/seams. |
| `leo-repo-dev-ex-analytics-tracking-audit` | `leo-repo-dev-ex-analytics-tracking-audit` | Product analytics tracking: plan (questions→events), implement (fire through hook), audit (scorecard 0-10). |

---

## Cluster 6 — `leo-orchestrator-skills` (all orchestration/planning)

Role: orchestrator. Lives at `plugins/leo-orchestrator-skills/skills/`

| SKILL.md name | Folder name | What it does |
|--------------|-------------|--------------|
| `leo-agentic-manager-product-product-ux-research-prd-to-tracker-work` | `leo-agentic-manager-product-product-ux-research-prd-to-tracker-work` | Turn PRD page into tracker milestones/issues; triage project issues against page version; build handoff. |
| `leo-agentic-manager-product-product-ux-research-idea-to-prd` | `leo-agentic-manager-product-product-ux-research-idea-to-prd` | Turn product/marketing idea into PRD page with decisions tab; spec, code grounding, research, decide, communicate. |
| `leo-orchestrator-playbook-steps-steps` | `leo-orchestrator-playbook-steps-steps` | Long steps the orchestrator agent points to: tier L, e2e, CI, git, agent budget, review, tiers, plan-route-brief. |
| `leo-orchestrator-sync-personal-personal` | `leo-orchestrator-sync-personal-personal` | Layer personal orchestrator on a repo's orchestrator; find conflicts, ask resolution, save answers. |
| `leo-dev-ex-skill-policy-exec-refactor` | `leo-dev-ex-skill-policy-exec-refactor` | Refactor skills into policy/exec pattern: SKILL.md = policy, references/scripts = mechanics. Corpus audit, script extraction plan, refactor execution. |
| `leo-agentic-manager-product-eng-coder-spec-driven` | `leo-agentic-manager-product-eng-coder-spec-driven` | Spec-driven development process for coder agents: brief, research, scope, red-first, verification, git, report. |

---

## Cluster 7 — `leo-maintainer-skills` (maintainer/triage)

Role: maintainer. Lives at `plugins/leo-maintainer-skills/skills/`

| SKILL.md name | Folder name | What it does |
|--------------|-------------|--------------|
| `leo-repo-prod-ops-prod-error-triage` | `leo-repo-prod-ops-prod-error-triage` | Triaging prod error-monitoring issues; root-cause findings, umbrella PR with sub-PRs per fix. |
| `leo-repo-prod-ops-nonprod-error-triage` | `leo-repo-prod-ops-nonprod-error-triage` | Triaging non-prod error-monitoring issues (staging, dev, personal); grouped by stage then category. |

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