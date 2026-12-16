# Skills stress test, 2026-11-30

Report only. No skill was edited. Plugin version 0.2.3, 48 skills, 6 agents, 26 commands.

## Coverage (what was and was not read)

- **Read in full:** `rules/constitution.md`, `rules/personal-claude.md`, `product-eng-coding-principles`, `constitution-agent-behavior-rules`.
- **Read in part:** `product-eng-typescript-rules` (comments), `git-flow-release`, `ctpo`, `constitution-superpowers-stand-ins`, `test-architecture-rules`, `product-eng-zod-schema-rules`, `ship`.
- **Mechanical only (script or grep, no semantic read):** the other ~38 skills, the commands and the biome plugins.
- A no-fan-out budget was chosen, so the semantic pass is a sample, not a full audit. The 38 unread skills may hold more conflicts.

## A. Internal conflicts (fix first)

| # | Conflict | Locations | Fix |
|---|---|---|---|
| C1 | **Spec and plan location and commit status: three answers.** "Save specs to `.docs/spec/` (committed) and plans to `.docs/plans-local/` (gitignored)" vs "Never commit plan/spec/ui-designer markdown; skip any skill step that says to" vs the fallback writes `.docs/plans/YYYY-MM-DD-<topic>-design.md` and `-plan.md`. | `product-eng-coding-principles` L31, `constitution-agent-behavior-rules` "Output and documents", `constitution-superpowers-stand-ins` §1 and §2 | Pick one. Specs: committed or not. Plans: `.docs/plans-local/`. Make the other two point at it. |
| C2 | **Comment rule contradicts itself, inside one section.** L11 counts "an invariant, workaround or bug ref that must travel with the code" as a justified comment, while L22 says "Rationale, current state, numbers and workarounds go stale" so skip. Also "Comment every non-obvious side effect, with the why" (L12) and "a non-default timeout carries a one-line comment with the WHY" (`test-architecture-rules` L58) vs L22. | `product-eng-typescript-rules` L11, L12, L22; `test-architecture-rules` L58 | Add the tie-break: a why that names a live constraint is kept; a why that records a number or current state is skipped. |
| C3 | **Comment scope.** "Comment non-obvious business rules concisely" has no line limit and no zero-by-default. Core says max 2 lines. | `product-eng-coding-principles` "Code style" vs `rules/constitution.md` | Delete the engineering-principles bullet; it is covered by `product-eng-typescript-rules`. |
| C4 | **Abstraction threshold.** Core: "Abstract only with 3+ production consumers." Engineering principles: "A chain that repeats or grows is a missing object" (no numeric threshold), and "Prefer OO for core domain concepts ... model them as classes". | `rules/constitution.md` vs `product-eng-coding-principles` "Abstract as an object" and "Object-oriented ui-designer" | State that the 3+ rule governs helpers and wrappers; classes for domain concepts are exempt only when they own state or a boundary. |
| C5 | **Proactive vs wait-for-go, gates restated in several wordings.** "Be proactive: do the obvious next step ... ask only for destructive or outward-facing actions" and "Treat a decision as go" vs "Plan before code ... wait for go" and "Report, then wait for the go-ahead" on bugs. | `product-eng-coding-principles`, `rules/personal-claude.md`, `rules/constitution.md`, `constitution-agent-behavior-rules` | A gates list already exists in `constitution-agent-behavior-rules` "Working with requests" (plan go, merge or push to a shared branch, report-then-wait on bugs). Point the other places at it instead of restating. |
| C6 | **Stale test suite.** `tests/run.sh` fails 2 checks on a clean `main` (249 passed): it expects the test-invocation guard to block Playwright without a worker flag, but that block is commented out ("Worker limit disabled by Leo"). `test-architecture-rules` now says workers go through `E2E_WORKERS`. | `tests/run.sh` L200-201, `scripts/guard-test-invocation.sh` | Delete the two checks and the commented block. |

## B. Dead and drifted references

1. **The plugin is BEHIND the unscoped copies (the `~/.claude` copies are newer).** `~/.claude/skills/agentic-manager-product-design-reviewer-critique-review/SKILL.md` (Nov 28 17:50) has rules 9, 10 and 11 (canvas lanes, overlay stacking, one state one fixture) that the plugin copy (Nov 27) lacks; `agentic-manager-product-design-reviewer-critique-review` has the matching extra rules 9-11 in `~/.claude`. Everything else in both skill folders is identical (`diff -rq` shows only SKILL.md differs, one hunk each). Do NOT delete the `~/.claude` copies first: port the hunks into the plugin, then remove them. The session lists both `X` and `leo:X`, so until then the two versions give different reviews.
2. `~/.claude/commands/triage-sentry-prod.md` is the old Plannix-hardcoded version (`staging`, `Connection 3`); the plugin version is the generic one. Here the `~/.claude` copy is the stale one. Delete it.
3. **The plannix repo's vendored plugin copy is drifted too.** `/Users/leobo/Desktop/Repos/plannix/.agents/plugins/core-plugin/skills` lacks about 20 skills (all ui-designer skills, `constitution-agent-behavior-rules`, `install-prerequisites`, `domain-dev-ex-declutter-cleanup` and others) and differs in `product-eng-serverless-backend`, `product-eng-ddd-cqrs-backend`, `product-eng-coding-principles`, `git-flow-release` (+ `references/branches-and-merges.md`), `ship`, `agentic-manager-product-design-ui-copy-rules`, `product-eng-storybook-rules`, `test-architecture-rules`. Plannix `.claude/skills/*` symlinks point into it, so Plannix sessions read the older rules. Not diffed line by line.
3. `/guidelines-opportunity` is recommended in `product-eng-coding-principles` L94 and exists nowhere in this repo or `~/.claude`. Remove the bullet or ship the command.
4. `test-suite-audit` cites `test-architecture-rules references/layers-and-e2e.md` (exists, OK) but its own `references/classifier-brief.md` is not linked from SKILL.md.
5. `test-architecture-rules` L80 points at `debug-bug-fix-verification references/verify-before-asserting.md` (exists). The dead-link script flagged it only because it looked in the wrong folder; no action.
6. `design-ui-review` still says "keep running `reviewer`, `px-fe-audit` and `px-ui-done`" until a mapping is done. `px-fe-audit` and `px-ui-done` live in the plannix repo; the migration is unfinished.
7. `constitution-agent-behavior-rules` names skills `parallel-agent-dispatch` and `unattended-workflows` without the `` prefix (L40, L41). The prefix-based dead-ref scan cannot see them.
8. `ship` reads `/Users/leobo/Desktop/Repos/plannix/.agents/skills/linear-planning/references/team-conventions.md` (absolute personal path) at L344.
9. `product-eng-ddd-cqrs-backend` points at `.claude/plans/pillar-entities-spec.md`, a plan file that is not in this repo.
10. The README still lists pre-0.2.0 names in the migration notes (intentional, tagged renames-skip).

## C. Inefficiencies

1. **Blank descriptions in the session skill list (cause unconfirmed).** All 48 SKILL.md descriptions are present, single-line and under 600 characters, yet about 25 leo skills from `product-ux-research-prd-to-tracker-work` onward show with a name and no description in the session list. Length is not the cause: `product-eng-zod-schema-rules` (217 chars) is blank while `agentic-manager-product-design-reviewer-critique-review` (568) and `agentic-manager-product-design-reviewer-critique-review` (430) display fully, and `check-learnings` shows its text in the middle of the blank run. A blank entry may trigger on name only. Next step: run `/skill-doctor` or ask the claude-code-guide agent. Three commands (`ci-wait`, `pr-hygiene-gate`, `sst-stage-ops`) are absent from the list because they set `disable-model-invocation: true`, which is expected.
2. **Verbatim duplication of the same rule in 3 to 6 files.**
   - "Plan before code / 5 bullets / small = one module, at most 3 files": `rules/constitution.md`, `rules/personal-claude.md`, `product-eng-coding-principles`, `ctpo`, `constitution-agent-behavior-rules`, `constitution-superpowers-stand-ins`.
   - Git safety block (absolute paths, no `git add -A`, no `git stash`): `constitution`, `personal-claude`, `git-flow-release`, `ship`, `domain-dev-ex-declutter-cleanup`.
   - "No feature flags": `constitution`, `personal-claude`, `product-eng-coding-principles`, `product-eng-coder-spec-driven`.
   - "Ask with AskUserQuestion": 7 times inside `product-eng-coding-principles` alone, plus `constitution` and your global CLAUDE.md.
   Fix: one home per rule (the always-loaded core), skills point to it. Drift risk is already real (C2, C5).
3. **Agent preload cost.** `backend-coder` loads about 62 KB of skills before its first token, `frontend-coder` about 43 KB, `fullstack-coder` about 39 KB, `reviewer` about 30 KB. `test-architecture-rules` (16 KB) is preloaded by three coders and `product-eng-typescript-rules` by four agents. Fix: preload `product-eng-coder-spec-driven` plus the matching stack skill only, load `test-architecture-rules` when the brief includes tests.
4. **Oversized bodies that should split into `references/`:** `ship` 26 KB, `test-suite-audit` 24 KB (has its own references but still 24 KB), `test-architecture-rules` 16 KB, `product-eng-coding-principles` 13.6 KB (also has references), `git-flow-release` 13.3 KB. `ctpo` agent is 16.7 KB and is read in full on every dispatch.
5. **Always-on cost.** `constitution` (2.6 KB) ends with "Load skills `product-eng-coding-principles`, `debug-bug-fix-verification`, `git-flow-release`", which together are about 33 KB. If the model follows it every session, the always-loaded layer is 12x larger than its stated 1.8 KB. The README says "~1.8KB" but the file is 2,655 bytes: stale number.
6. **Engineering principles is a catch-all.** It holds worktree setup, tracker bulk-change rules, logging levels, npm export barrels and umbrella-PR policy under "Working agreement". Several belong in `git-flow-release` or `monorepo-health-check`, which cuts a skill that triggers on "planning a feature" down to what that trigger needs.

## D. Trigger collisions (descriptions)

1. Review: `agentic-manager-product-design-reviewer-critique-review`, `design-canvas-review`, `design-ui-review`, `agentic-manager-product-design-reviewer-critique-review`, `product-eng-reviewer-convention-audit`, `product-eng-reviewer-convention-audit` (command) and the `reviewer` agent all fire on "review the UI/diff".
2. Debug and verify: `debug-bug-fix-verification` vs `superpowers:systematic-debugging` vs `superpowers:verification-before-completion`; the fallback skill says to prefer superpowers, the core says to load the leo one.
3. Git: `git-flow-release` vs `ship` vs `retarget-branch` vs `persisted-schema-migration` vs `superpowers:finishing-a-development-branch` vs `superpowers:using-git-worktrees`.
4. Testing: `test-architecture-rules`, `test-suite-audit` (`tests/run.sh` allow-lists a "v2 test-strategy variant" description prefix, a leftover that suggests a v1/v2 pair once existed), `test-suite-audit`, `test-suite-audit`.
5. Triage: `check-learnings`, `check-learnings`, `domain-dev-ex-declutter-cleanup`.

## E. Eval exploration

### What exists
- Two skills have eval material: `agentic-manager-product-design-reviewer-critique-review` (4 cases with graders, answer keys, `feedback.jsonl`) and `agentic-manager-product-design-reviewer-critique-review` (`feedback.jsonl` only, no cases).
- `plugin.json` has no `experimental.evals`, and `claude plugin eval` looks for `evals/` at the plugin root. The existing cases sit under `skills/<skill>/evals/`, so a root run finds none. Two layouts, Leo's choice: (a) root `evals/<skill>/<case>/`, tagged by skill, run with `--tag`; (b) `--eval-dir skills` (or `experimental.evals: "skills"`), which per the help globs `**/case.yaml` below that directory and should pick up the existing design-review cases without moving them, with results landing in `skills/results/`. (b) is unverified.
- **Scoring caveat for tier 1:** under the default with/without ablation, `tool_used: Skill` graders are "plugin-fired indicators, not part of the score", so a trigger-only case has no score and `--threshold` does nothing for it. Run tier 1 with `--ablation none` or add a scored grader. How to assert "skill NOT used" for near-miss cases is unconfirmed; ask the claude-code-guide agent for grader syntax before scaffolding.
- CLI facts (from `claude plugin eval --help`): cases are `case.yaml` or `prompt.md` + `graders/*.md`; 3 runs per case by default; ablation runs a no-plugin baseline and reports the delta; `tool_used: Skill` graders count as "plugin fired" indicators; `--max-cost-usd` caps spend; `claude plugin eval init <name>` scaffolds via an interview. Runs are billed, so nothing was run.

### Four tiers for the 48 skills

| Tier | Method | Skills | Cases |
|---|---|---|---|
| 1. Trigger | Positive prompt plus a near-miss prompt; grader `tool_used: Skill` | All 48 (the commands too) | 2 per skill, about 100 short cases. Cheapest, and it measures the blank-description issue (section C, item 1) directly. |
| 2. Behavior on fixture | Give a bad file, grade the fix. Reuse `biome-plugins/__fixtures__/*/bad.ts` as inputs | `product-eng-typescript-rules`, `product-eng-zod-schema-rules`, `product-eng-react-component-rules`, `product-eng-frontend-api-layer`, `product-eng-ddd-cqrs-backend`, `product-eng-serverless-backend`, `test-architecture-rules`, `agentic-manager-product-design-ui-copy-rules`, `product-eng-storybook-rules` | 2 to 3 per skill. 40 fixtures already exist. |
| 3. Seeded defect plus clean control | Copy the `agentic-manager-product-design-reviewer-critique-review` pattern: known defects (recall, severity) and a clean input (precision) | `agentic-manager-product-design-reviewer-critique-review`, `design-ui-review`, `design-canvas-review`, `agentic-manager-product-design-reviewer-critique-review`, `product-eng-reviewer-convention-audit`, `test-suite-audit`, `reviewer` agent, `dev-ex-reviewer` agent | 2 per skill. |
| 4. Conflict probes | One prompt that sits on a known conflict from section A and a grader for each side | C1, C2, C4, C5 | 4 cases. Proves a fix removed the conflict. |
| Skip or mock | Side effects (AWS, Sentry, Linear, git push, stage wipe) | `ship`, `branch-promotion-pr`, `sst-stage-ops`, `hotfix`, `px-sentry-*`, `product-ux-research-prd-to-tracker-work`, `use-case-write-support-articles` | Trigger case only; run the rest against a dry-run fixture repo if ever. |

### Metrics to record per run
Trigger rate on positives, false-trigger rate on near-misses, ablation delta (with vs without plugin), fixture pass rate, recall, precision on the clean control, score spread over 3 runs (target 6 points or less), cost per case.

### Suggested order and cost
1. Tier 4 conflict probes (4 cases, about 10 minutes of runs): confirms C1, C2, C4, C5 behave as the audit says.
2. Tier 1 trigger evals for the 12 skills most likely to collide (section D): about 24 short cases.
3. One tier 2 and one tier 3 example, then decide whether to scale.
Run with `claude plugin eval . --tag <skill> --max-cost-usd <cap> --threshold 0.8` after Leo approves a cap.

## F. Agents and skills: trim and consolidation pass (second look)

Read in full: the 4 small agents, `reviewer`, `product-eng-coder-spec-driven`. Verified by grep: the duplicated text and the conflict below.

### F1. Conflict (fix first)
- **Do coders run Playwright specs?** `README.md` L46 and `product-eng-coder-spec-driven` L22 say "coders never run Playwright / a Playwright spec is the exception: coders never run it". `frontend-coder`, `fullstack-coder`, `product-eng-coder-spec-driven` "UI specs" and `test-architecture-rules` say "run each spec you wrote or changed, one file at a time, at most 2 workers, without asking". The coder report format then says "specs written or changed (not run)". Pick one (the second is the current practice); fix the README line, the red-first exception and the report line.

### F2. Duplicated text between agents and `product-eng-coder-spec-driven` (which calls itself "the only home of the check commands")
1. "Run the specs you wrote or changed, one spec at a time, at most 2 workers" appears in 5 files: `frontend-coder`, `fullstack-coder`, `ctpo`, `product-eng-coder-spec-driven` (twice) and `test-architecture-rules`.
2. "Checks: only the commands in coder-workflow, one after another, in the foreground" is restated in all 3 coders. "Kill any dev server by PID" is in 2 coders and in the workflow.
3. The report format is restated in each coder although `product-eng-coder-spec-driven` owns it ("Report, in this order").
4. `product-eng-coder-spec-driven` holds orchestrator-level rules a coder cannot act on: "when the next chunk of a multi-PR plan is specified, start it while CI runs" (also in `git-flow-release`) and "the whole-branch final review is the load-bearing gate". Coders never dispatch, branch or watch CI. Move to the orchestrator or git skill.
5. `frontend-coder` and `fullstack-coder` share 5 near-identical bullets (UI tests, specs, kill servers, checks, report).

### F3. Preload cost versus what the agent needs
| Agent | Preload today | Needed up front |
|---|---|---|
| `backend-coder` | 62 KB (6 skills) | `product-eng-coder-spec-driven` + `product-eng-typescript-rules` + one stack skill |
| `frontend-coder` | 43 KB (4 skills; 6 more on demand) | same, `test-architecture-rules` only when the brief has tests |
| `fullstack-coder` | 39 KB (3 skills) | already uses on-demand loading for stacks |
| `reviewer` | 30 KB (2 skills) | `product-eng-coding-principles` (11.8 KB) is preloaded but the one rule it needs, the forwarder sweep, is already written inline in the agent |
`test-architecture-rules` (16 KB) is preloaded by all 3 coders; `product-eng-typescript-rules` by 4 agents.

### F4. `reviewer` repeats the skills it also loads
The Backend checklist (items 3, 5, 6, 7) restates `product-eng-zod-schema-rules` and `product-eng-ddd-cqrs-backend`, which the reviewer loads for backend diffs. The Copy checklist overlaps `agentic-manager-product-design-ui-copy-rules`. "E2E coverage" is orchestrator work (it ends with a run proposal the orchestrator asks the user about). Replace the restated items with "apply the loaded skill's rules" plus the checks only the reviewer does (forwarder sweep, rename grep, UNVERIFIED list).

### F5. Review surfaces that overlap
Six reviewers fire on "review this diff or UI": `reviewer` (agent), `product-eng-reviewer-convention-audit` (skill), `agentic-manager-product-design-reviewer-critique-review`, `design-ui-review`, `design-canvas-review` and the `product-eng-reviewer-convention-audit` and `product-eng-reviewer-convention-audit` commands. `design-ui-review` still says "keep running reviewer, `px-fe-audit` and `px-ui-done` until the mapping is done"; the migration is unfinished.

### F6. Design family
- `agentic-manager-product-design-reviewer-critique-review` (18 KB) and `agentic-manager-product-design-reviewer-critique-review` (10 KB) carry the same canvas-lane and fork text ("Lanes sit side by side" / "Lanes must sit side by side"). The completeness skill should point to the review's rule, as its rules 10 and 11 already do.
- Six ui-designer skills total 45 KB of SKILL.md. The three small ones (`designer` 2.3 KB, `canvas-review` 2.4 KB, `ui-review` 2.0 KB) are thin wrappers over `design-corpus` and `agentic-manager-product-design-reviewer-critique-review`.

### F7. Tiny skills that could fold in (low value, each costs a listing line every turn)
`constitution-agent-behavior-rules` (0.8 KB), `parallel-agent-dispatch` (1.5 KB) into `constitution-agent-behavior-rules` `references/` (it already points to both); `persisted-schema-migration` (1.5 KB) into `git-flow-release`; `preflight-checks` and `test-suite-audit` into `ship` `references/`; `product-eng-app-routing-rules` (1.3 KB) into `product-eng-react-component-rules`; `constitution-agent-behavior-rules` (1.6 KB) into `check-learnings`. Saves 7 listing lines, about 500 tokens a turn, but breaks every reference that names them, so do it last.

### F8. Recommendation, in order
1. Fix F1 (conflict). About 15 minutes.
2. F2 + F3 for the coders: one change that moves shared text into `product-eng-coder-spec-driven`, trims each agent to its few unique lines, and makes stack skills on-demand (the `fullstack-coder` pattern). Biggest saving: about 20-35 KB less preload per coder.
3. F4: trim `reviewer` and drop its `product-eng-coding-principles` preload.
4. F6: dedupe the two ui-designer skills.
5. F5 and F7 only after an eval shows the merged skills still trigger. An option for F3: merge `backend-coder` and `frontend-coder` into one `product`; skipped here because repos name those agents in their `## Orchestrator` Routing key, so a rename breaks them.
