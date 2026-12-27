# Policy and mechanism

## Policy and mechanism

# Layout and layers

**Layout:** `.claude-plugin/marketplace.json` (the `96-toolkit` marketplace), `plugins/<name>/` (plugins in three layers), `plugins/application/workflows/` (use-case workflow definitions), `scripts/setup/` (settings installer and prerequisite tooling), `tests/`, `docs/`. Every path in the tables below is relative to the repo root unless it starts with `plugins/`, `scripts/`, `tests/` or `docs/`.

**Three plugin layers:**

| Layer | Prefix | What | Where |
|---|---|---|---|
| Domain | `domain-*` | Core orchestratable skills — atomic capabilities that use cases compose. Each skill has a `SKILL.md` (policy + frontmatter capabilities block) and optional `references/` and `scripts/`. | `plugins/domain-<name>/skills/<skill-name>/` |
| Application | `application` | Use-case workflows that orchestrate domain skills. Workflow DAGs in `workflows/use-case-*.yml`, no skills of their own. | `plugins/application/workflows/` |
| Infra | `infra-*` | Cross-repo adaptation plumbing — adapters, administration, guard, souls. Adapts this repository to work in a different host repository (e.g. Plannix). | `plugins/infra-<name>/` |

**Plugins:** twenty-one across the three layers, listed with their contents in `FEATURE_MAP.md`. The hooks and Biome guard rules are in `guard` (`plugins/guard/`). Plannix values live in the plannix repo (`.claude/skills/working-with-plannix/`), not in a plugin here. A test fails if a plugin ever mentions Plannix.

| Layer | Plugins |
|---|---|
| Domain | copywriting, dev-ex, documentation, engineering, management, platform, ports, product-research, product, qa, security, shared, ui-design, visual |
| Application | application (use-case workflows under `plugins/application/workflows/`) |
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
| Commands | A command is a thin alias of a skill (the one exception is `question-asking`, which has no skill and triggers `ask-user`): `plugins/admin/commands/<name>/SKILL.md` sets `disable-model-invocation: true`, points at the skill that holds the rules, and keeps its own `eval/`. There are 16 commands (plus the `admin-dependencies` stub), for example `ship` (`ship`), `promote`, `hotfix`, `backport`, `retarget-branch`, `enforcement-opportunities-finding` and `triage-sentry-prod`. Skill evals are `<skill>/eval/*-eval.sh`, run by `tests/cases/27` | `plugins/admin/commands/` |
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


## Rule to enforcer map

# Rule to enforcer map

Generated by `scripts/enforcement-map.py`; do not edit by hand. `--check` fails if an oxlint rule or hook has no entry, a source no longer contains its key phrase, or this file is stale.

A rule is **stated** when a skill carries the same rule in prose, **lint-only** when only the oxlint rule states it, and **hook-only** when only the hook does.

## Oxlint rules (`oxlint-plugins/`)

| Rule | What it flags | Stated in |
|---|---|---|
| `hallmark` | Never `transition: all` — name the properties (transition-colors, transition-opacity, transition-transform) | lint-only |
| `handler-deps-repositories-only` | A module handler is injected with repositories only; another module's facts are read-only repos in core/repos; the current time is `now` on  | `../engineering/skills/ddd-cqrs-rules/references/di-and-module-interfaces.md` |
| `italian-copy-json` |  | lint-only |
| `native-ports` | Barrel file: import from the source module instead of re-exporting it. | lint-only |
| `no-arbitrary-tailwind-size` | Arbitrary Tailwind size (e.g. max-w-[560px]); use a named size token. | `../engineering/skills/react-component-rules/SKILL.md` |
| `no-as-cast` | No `as` casts except `as const`; narrow with safeParse or fix the upstream type. | `../engineering/skills/typescript-rules/SKILL.md` |
| `no-bare-use-require-permission` | Bare .use(requirePermission(...)); scope it with a path: .use(\\ | `../engineering/skills/serverless-rules/references/hono-routes.md` |
| `no-bare-uuid-entity-id` | Entity ids carry a domain prefix: `prefix_${randomUUID()}`. | `../engineering/skills/ddd-cqrs-rules/references/aggregates-entities-serializers.md` |
| `no-called-with-assertion` | Interaction assertion in a UI test; assert the visible result instead (scope this rule to UI test globs). Spies on boundary names (Slack, St | `../qa/skills/test-architecture-rules/SKILL.md` |
| `no-camelcase-numeric-constant` | Exported numeric constants are SCREAMING_SNAKE_CASE (`MAX_RETRIES`). | `../engineering/skills/typescript-rules/SKILL.md` |
| `no-card-secondary` | Card feedback=\\ | lint-only |
| `no-command-execute-payload` | A command's execute returns void or an object with a status field, never a payload; if it reads or derives, make it a query handler with a d | lint-only |
| `no-console-log-warn` | No console.log/warn in production code; use the Logger port, or delete debug chatter. Apply to non-test files via biome overrides and scope  | `../engineering/skills/serverless-rules/SKILL.md` |
| `no-db-raw` | No db.raw in a repo: add a typed helper or client method to the db abstraction and call that. | `../engineering/skills/serverless-rules/SKILL.md` |
| `no-declare-then-assign-constructor` | Declare-then-assign constructor; use a parameter property (`private readonly deps: XDeps`). | `../engineering/skills/ddd-cqrs-rules/references/di-and-module-interfaces.md` |
| `no-destructure-input` | Don't destructure the input parameter; read input.field so each field names the object it comes from. | `../engineering/skills/typescript-rules/SKILL.md` |
| `no-dynamic-error-message` | Error messages are static; carry variable data in fields or `cause`, not in the message string. | `../engineering/skills/serverless-rules/SKILL.md` |
| `no-dynamodb-scan` | No DynamoDB Scan; use Query against a key or index. | `../engineering/skills/serverless-rules/SKILL.md` |
| `no-enabled-on-is-valid` | `enabled` gated on isValid alone lags useWatch; gate on a predicate derived from the watched values. | `../engineering/skills/react-component-rules/references/react19-and-traps.md` |
| `no-enum-type-from-z-infer` | Enum types come from the const array: `(typeof X)[number]`, not z.infer of a z.enum schema. | `../engineering/skills/typescript-rules/SKILL.md` |
| `no-envelope-typed-execute` | execute() takes a minimal named-fields input, never the envelope type. | `../engineering/skills/ddd-cqrs-rules/references/cqrs-and-fcis.md` |
| `no-expect-in-story-play` | Story play functions drive UI state and do not assert; move the assertion to a CT or e2e test. | `../engineering/skills/storybook-rules/SKILL.md` |
| `no-fields-update` | No useFieldArray fields.update(); it remounts the row. Use setValue on the item path. | lint-only |
| `no-form-proxy-read` | form.watch()/formState are stale under the React compiler; use useWatch, useFormState or form.getValues(). | `../engineering/skills/react-component-rules/SKILL.md` |
| `no-handler-construction-in-route` | A route never builds a handler, service or repository inline; resolve it from the DependencyRegistry (registry.get) so wiring stays in one p | lint-only |
| `no-handler-deps-on-handler` | A handler never takes another handler as a dep; merge the commands or compose a read view. | `../engineering/skills/ddd-cqrs-rules/references/di-and-module-interfaces.md` |
| `no-handler-free-function-with-deps` | Handlers are classes with constructor deps; no exported run<Thing>(deps, arg) function. | `../engineering/skills/ddd-cqrs-rules/references/di-and-module-interfaces.md` |
| `no-handler-logging` | Handlers and flows never log: return the outcome or throw, and let the wiring layer log it. | `../engineering/skills/ddd-cqrs-rules/references/overview.md` |
| `no-hex-color-literal` | Hex color literal; use a design token (exempt the token file via biome overrides). | `../engineering/skills/react-component-rules/references/design-tokens-and-layout.md` |
| `no-import-reexport` | A file exports what it defines: import from the defining file instead of re-exporting an imported name. | `../engineering/skills/serverless-rules/references/lambda-handlers.md` |
| `no-inline-query-key` | Inline queryKey array; build keys in the feature's query-key factory (exempt *.qk.* via biome overrides). | lint-only |
| `no-legacy-vocab-in-persistence-file` | Legacy*/Deprecated*/LEGACY_* migration vocabulary belongs in the parallel <name>.sanitizer.ts, not in a .dao/.serializer/.model file; move i | lint-only |
| `no-link-onclick-without-href` | Link with onClick and no href is a button; use Button, or give Link an href. | lint-only |
| `no-list-by-method` | No list_by_x methods; filter through list options (a filter expression), or justify the extra method in one line. | `../engineering/skills/ddd-cqrs-rules/references/repositories.md` |
| `no-literal-motion-duration` | Literal motion duration; use the motion duration tokens. | `../engineering/skills/react-component-rules/SKILL.md` |
| `no-locale-string-methods` | Don't call toLocale*String; format through the project's date/number formatters. | `../engineering/skills/react-component-rules/references/components.md` |
| `no-maybe-prefix` | Name a lookup that can return nothing find<Thing>, not maybe<Thing>. | `../engineering/skills/typescript-rules/SKILL.md` |
| `no-module-level-let` | No module-level mutable state; own it in a Provider ref/state. | `../engineering/skills/react-component-rules/references/page-architecture.md` |
| `no-onclick-navigate` | Navigate with Link href (wrapping Button), not onClick router.push/navigate. | `../engineering/skills/app-routing-rules/references/nextjs.md` |
| `no-original-display-wrapper` | No { original, display } wrapper; use two sibling keys `xxx` + `xxx_in_display_currency`. | `../engineering/skills/typescript-rules/SKILL.md` |
| `no-partial-on-nullable-schema` | .partial() on a Nullable schema half; build the command with Required.extend(unwrapNullable(Nullable).shape). | `../engineering/skills/zod-schema-rules/SKILL.md` |
| `no-process-env-in-core` | No process.env in core/: take the value in through the module factory arguments. | `../engineering/skills/ddd-cqrs-rules/references/overview.md` |
| `no-randomness-in-mutator` | A mutator never mints randomness: generate the id or token in the handler and pass it in; only static create mints its own id. | `../engineering/skills/ddd-cqrs-rules/references/overview.md` |
| `no-raw-form-elements` | No raw input/select/textarea/label; use the shared form primitives (exempt the primitive package via biome overrides). | `../engineering/skills/react-component-rules/references/components.md` |
| `no-raw-table-elements` | No raw table markup; use the shared Table primitive (exempt the primitive itself via biome overrides). | `../engineering/skills/react-component-rules/references/components.md` |
| `no-raw-tailwind-spacing` | Raw numeric Tailwind spacing in className; use the semantic spacing tokens. | `../engineering/skills/react-component-rules/references/design-tokens-and-layout.md` |
| `no-render-smoke-test-name` | Render-only smoke test; assert a behavior or a state the user can see change. | `../qa/skills/test-architecture-rules/SKILL.md` |
| `no-repo-extends-persistence` | Repo composes the Db handle through its constructor; it never inherits persistence. | `../engineering/skills/ddd-cqrs-rules/references/overview.md` |
| `no-repo-private-normalize` | Repo owns no private normalize/heal; read-boundary reconciliation lives on the Sanitizer. | `../engineering/skills/ddd-cqrs-rules/references/overview.md` |
| `no-returntype-of-module-factory` | Declare the module interface; never ReturnType<typeof createXModule>. | lint-only |
| `no-route-factory-test-deps-seam` | No makeXRoutes(deps?) seam that exists only for tests; extract a pure function instead. | `../engineering/skills/serverless-rules/references/hono-routes.md` |
| `no-screaming-case-list` | ALL_CAPS is for numbers, never lists; name taxonomy arrays in camelCase (`coverageTypes`). | `../engineering/skills/typescript-rules/SKILL.md` |
| `no-sentry-capture` | No Sentry.capture* in app code; report through the Logger port (the Logger adapter file itself is exempt). | `../engineering/skills/serverless-rules/SKILL.md` |
| `no-silent-pass-catch` | Silent-pass guard: .catch(() => false/true/undefined) swallows the failure; assert the state instead. | `../qa/skills/test-architecture-rules/SKILL.md` |
| `no-single-letter-identifier` | No single-letter names (`_` is allowed); name the value for what it is. | `../engineering/skills/typescript-rules/SKILL.md` |
| `no-sst-stage-branching-in-stack` | No process.env.SST_STAGE comparison in a stack file; STAGE-derived values go in sst-config (static-config.ts / table-config.ts). | lint-only |
| `no-state-reexposing-getter` | Getter only re-exposes private state (`return this.#field`, `this.#state.<same name>`, `this._field`); expose behavior or a readonly field i | `../engineering/skills/ddd-cqrs-rules/references/aggregates-entities-serializers.md` |
| `no-static-async-method` | Candidate: static async method; prefer an injected instance method. | lint-only |
| `no-story-meta-title` | No title: in story meta; let Storybook auto-title from the file path. | `../engineering/skills/storybook-rules/SKILL.md` |
| `no-svg-import` | No ad hoc .svg imports; use the project's icon set. | `../engineering/skills/react-component-rules/references/components.md` |
| `no-switch-default-without-never` | Switch `default` must assign the value to a never-typed const (`const exhaustive: never = value`) so new cases fail to compile. | `../engineering/skills/ddd-cqrs-rules/references/cqrs-and-fcis.md` |
| `no-switch-without-default` | Switch needs `default: { const _exhaustive: never = value; ... }` so new cases fail to compile. When switching on a property of a union (`x. | `../engineering/skills/ddd-cqrs-rules/references/cqrs-and-fcis.md` |
| `no-testing-library-render` | No new jsdom render tests: extract the pure logic, or cover the behavior in the UI suite. | `../qa/skills/test-architecture-rules/SKILL.md` |
| `no-undefined-assignment` | Never assign undefined; omit the key with a conditional spread: ...(x != null && { key: x }). | `../engineering/skills/typescript-rules/SKILL.md` |
| `no-use-mock-data-toggle` | No USE_MOCK_DATA toggle; mock at the network boundary (MSW / Playwright route) instead. | `../qa/skills/test-architecture-rules/references/mocks-and-seams.md` |
| `no-vendor-sdk-in-modules` | A module or engine never imports a vendor SDK or its types: define a port in the module with domain types and map in `integrations/<vendor>/ | lint-only |
| `no-wait-for-timeout` | Fixed sleep in a Playwright spec races the page; use a web-first assertion, waitForLoadState, expect.poll, or hold the mock with a gate (e.g | `../qa/skills/test-architecture-rules/references/layers-and-e2e.md` |
| `plugin2` | literal duration | lint-only |
| `plugin3` | repositories only | lint-only |
| `prefer-array-methods` | Imperative loop or forEach; prefer array methods (reduce/filter/map/flatMap/some/every/find, Object.entries for objects). for...of is for aw | `../engineering/skills/typescript-rules/SKILL.md` |

## Hooks (`hooks/hooks.json`)

| Event | Matcher | Script | What it does | Stated in |
|---|---|---|---|---|
| SessionStart | `-` | `prereqs.py` |  | hook-only |
| SessionStart | `-` | `session-preferences.sh` | SessionStart: inject the owner's personal preferences-reading (preferences-reading) as context, | hook-only |
| PreToolUse | `Bash` | `guard-worktree-rm.sh` | Worktrees hold huge node_modules; a foreground recursive delete times out. Require the background form (a segment ending in &). | hook-only |
| PreToolUse | `Bash` | `guard-git-footguns.sh` | Blocks blanket staging and git stash (206-file mis-push, lost untracked files). Quoted strings (commit messages) are ignored. | `../platform/skills/releases-releasing/SKILL.md` |
| PreToolUse | `Bash` | `guard-prod-curl-pkill.sh` | Asks before curl writes to prod hosts (regex in $LEO_PROD_HOST_PATTERN; unset = skip); denies (no prompt) pkill/killall by process name, sin | hook-only |
| PreToolUse | `Bash` | `guard-test-invocation.sh` | Blocks watch-mode `pnpm test-ct`, which never exits. | hook-only |
| PreToolUse | `Bash` | `guard-force-push.sh` | Blocks force-push, mirror-push or deletion of the repo's long-lived branches (Base/Integration/Release branch keys, plus main/master) and -- | `../platform/skills/releases-releasing/references/branches-and-merges.md` |
| PreToolUse | `Bash` | `guard-aws-stripe-destructive.sh` | Asks before destructive or mutating aws verbs (delete, terminate, put, update, attach, publish...) and Stripe live-mode/write calls (setting | hook-only |
| PreToolUse | `Bash` | `merge-ci-gate.sh` | Blocks `gh pr merge` while the PR's CI checks are pending or failing. | `../platform/skills/releases-releasing/references/branches-and-merges.md` |
| PreToolUse | `Edit\|Write` | `guard-lockfiles.sh` | Asks before Write/Edit touches a lockfile (regenerate via the package manager) or a tracked migration file. | hook-only |
| PostToolUse | `Write\|Edit` | `prereqs.py` |  | hook-only |
| PostToolUse | `Write\|Edit` | `guard-new-suppression.sh` | Warns (never blocks) when a Write/Edit adds a lint or type suppression or a skipped test. | hook-only |
| PostToolUse | `Bash` | `report-push-sha.sh` | After a git push, surface the pushed commit's SHA and the CI lookup that avoids stale runs. | hook-only |
| Stop | `-` | `require-ask-user-question.sh` | Stop hook: when the turn ends on a question, a proposed next action ("Next:", "want me to") or a CI wait in prose, and AskUserQuestion was n | `../session/skills/agent-behavior-rules/SKILL.md` |


---

## Plugin: `dev-ex`

**17 skill(s):**

- [`analytics-tracking-auditing`](skills/analytics-tracking-auditing.md)
- [`command-skill-aliasing`](skills/command-skill-aliasing.md)
- [`dev-server-starting`](skills/dev-server-starting.md)
- [`enforcement-opportunities-finding`](skills/enforcement-opportunities-finding.md)
- [`exercise-scaffolding`](skills/exercise-scaffolding.md)
- [`feature-mapping`](skills/feature-mapping.md)
- [`git-worktrees-using`](skills/git-worktrees-using.md)
- [`monorepo-health-checking`](skills/monorepo-health-checking.md)
- [`prompt-auditing`](skills/prompt-auditing.md)
- [`questionnaire-sending`](skills/questionnaire-sending.md)
- [`repo-decluttering`](skills/repo-decluttering.md)
- [`skills-naming-rules`](skills/skills-naming-rules.md)
- [`skills-organization-adding`](skills/skills-organization-adding.md)
- [`skills-writing`](skills/skills-writing.md)
- [`text-cutting`](skills/text-cutting.md)
- [`verification-before-completing`](skills/verification-before-completing.md)
- [`wizard-script-writing`](skills/wizard-script-writing.md)
