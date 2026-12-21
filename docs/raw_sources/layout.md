# Layout and layers

**Layout:** `.claude-plugin/marketplace.json` (the `96-toolkit` marketplace), `plugins/<name>/` (plugins in three layers), `plugins/application/workflows/` (use-case workflow definitions), `scripts/setup/` (settings installer and prerequisite tooling), `tests/`, `docs/`. Every path in the tables below is relative to the repo root unless it starts with `plugins/`, `scripts/`, `tests/` or `docs/`.

**Three plugin layers:**

| Layer | Prefix | What | Where |
|---|---|---|---|
| Domain | `domain-*` | Core orchestratable skills — atomic capabilities that use cases compose. Each skill has a `SKILL.md` (policy + frontmatter capabilities block) and optional `references/` and `scripts/`. | `plugins/domain-<name>/skills/<skill-name>/` |
| Application | `application` | Use-case workflows that orchestrate domain skills. All use-case skills named `use-case-*`. Workflow DAGs in `workflows/*.yml`. | `plugins/application/skills/<skill-name>/` and `plugins/application/workflows/` |
| Infra | `infra-*` | Cross-repo adaptation plumbing — adapters, administration, guard, souls. Adapts this repository to work in a different host repository (e.g. Plannix). | `plugins/infra-<name>/` |

**Plugins:** twenty-one across the three layers, listed with their contents in `FEATURE_MAP.md`. The hooks and Biome guard rules are in `guard` (`plugins/guard/`). Plannix values live in the plannix repo (`.claude/skills/working-with-plannix/`), not in a plugin here. A test fails if a plugin ever mentions Plannix.

| Layer | Plugins |
|---|---|
| Domain | copywriting, dev-ex, documentation, engineering, management, platform, ports, product-research, product, qa, security, shared, designing-ui, visual |
| Application | application (all use-case skills under `plugins/application/skills/`) |
| Infra | adapters, administration, guard, souls |

**Skill contract (machine-readable):** Every `SKILL.md` frontmatter includes a `capabilities` block declaring `inputs`, `outputs`, `preconditions`, `effects` and `eval`. The orchestrator reads this frontmatter (not prose) to validate preconditions before dispatching and to parse structured input/output between workflow steps.

| Layer | What | Where |
|---|---|---|
| On demand | One skill per technology or topic (+ `references/`), flat folders, one per skill; the spec-driven development phase of each is listed in `docs/raw_sources/skills.md`. The manifest lists `./skills/`; a skill's name is its folder name | `skills/<name>/` |
| Workflow definitions | DAGs of skill invocations with `inputs`, `outputs`, `depends_on`, `timeout`, `retries`, `on_failure` | `plugins/application/workflows/` |
| Post-edit checks | The prerequisite gate (tells Claude to create a missing prerequisite first) and a reminder when an edit adds a lint or test suppression | `scripts/setup/prereqs.py`, `guard-new-suppression.sh` |
| Workflow guards | Block blanket `git add`/`git stash` and foreground worktree deletes, ask before lockfile and tracked-migration edits, report the pushed SHA after a push | `plugins/guard/hooks/guards/`: `guard-git-footguns.sh`, `guard-worktree-rm.sh`, `guard-lockfiles.sh`, `report-push-sha.sh` |
| PR, push and CI guards | Block force-push to protected branches and `--no-verify`, and `gh pr merge` while CI is pending or failing (`# skip-ci-gate` bypasses); ask on destructive `aws`/Stripe live calls | `guard-force-push.sh`, `merge-ci-gate.sh`, `guard-aws-stripe-destructive.sh` |
| Shell guards (registered) | Prod `curl` writes (`LEO_PROD_HOST_PATTERN`) and `pkill`, watch-mode `test-ct`. Inert where the repo sets no matching Orchestrator key | `guard-prod-curl-pkill.sh`, `guard-test-invocation.sh` |
| Session hooks | At Stop, require `AskUserQuestion` when a turn ends on a question. Tracker, PR-key and copy rules are stated in skills, not hooks | `require-ask-user-question.sh` |
| Lint | Biome GritQL plugins with bad/good fixtures | `plugins/guard/biome-plugins/` |
| Prerequisites | Utils, guard tests, test doubles and configs the rules assume exist | `scripts/setup/prereqs/` |
| Agents | `ux-researcher`, `ui-designer`, `ui-designer-reviewer`, `eng`, `eng-reviewer` (read-only convention audit), `manager-entry`, `platform` (release manager), `dev-ex`, `dev-ex-reviewer` (read-only leftovers and scope check after a bulk rewrite); each preloads the matching `*` skills | `plugins/<name>/agents/` |
| Commands | A command is a thin alias of a skill (the one exception is `asking-questions`, which has no skill and triggers `ask-user`): `plugins/admin/commands/<name>/SKILL.md` sets `disable-model-invocation: true`, points at the skill that holds the rules, and keeps its own `eval/`. There are 16 commands (plus the `admin-dependencies` stub), for example `ship` (`ship`), `promote`, `hotfix`, `backport`, `retarget-branch`, `enforcement-opportunities-finding` and `triage-sentry-prod`. Skill evals are `<skill>/eval/*-eval.sh`, run by `tests/cases/27` | `plugins/admin/commands/` |
| Regression suite | Frontmatter, manifest, hook checks, scan + gate, skills-organization-adding, Grit | `tests/run.sh [biome-binary]` (helpers in `tests/lib.sh`, one file per section in `tests/cases/`) |

**Repo-neutral hooks.** Branch names, tracker keys, hosts and languages come from the vocabulary keys below or from env (`LEO_PROD_HOST_PATTERN`); a repo that sets none gets the static fallbacks (long-lived branches `main|master|staging|dev|develop`) or an inert hook.

## Feature map: setup reports, a skill owns it

| Part | Role | Where |
|---|---|---|
| Vocabulary key | `Feature map` names the map file; fallback `FEATURE_MAP.md`, `n/a` means the repo has none | `vocabulary-port/references/concepts.md`, repo instructions file (`AGENTS.md`, else `CLAUDE.md`) `## Orchestrator` |
| Setup (report only) | `scan` returns `featureMap` (`present` with entry count, `missing`, `n/a`); the TUI Apply screen shows it and points to the skill when missing. Setup never builds or edits the map | `scripts/setup/setup.py` (`feature_map_status`), `scripts/setup/README.md` |
| Skill (rules and build) | When to read the map, how to update it when a PR adds, moves or removes a mapped path, how to build it | `plugins/common/skills/feature-map/` (`references/format.md`, `update.md`, `build.md`) |
| Users | `manager-entry` reads it before planning and briefing and keeps it current; coders get the relevant entries in the brief and do not load the skill | `manager-entry` agent, briefs |

Flow: setup `scan` shows `missing` → an agent runs the skill's `build.md` → later PRs follow `update.md` → `scan` shows `present` and the entry count.

## Orchestration contract

The orchestrator (`manager-entry`) reads workflows from `plugins/application/workflows/`, resolves skill aliases via `plugins/management/registry.md`, reads skill input/output schemas from `SKILL.md` frontmatter `capabilities` block, executes steps with `depends_on` gating, and writes `outside_requests` that are fulfilled by infra adapters. Roles never call adapters directly — they hand outside requests up to the orchestrator.
