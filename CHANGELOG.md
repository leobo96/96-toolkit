# Changelog

## Unreleased: six more commands

- `/admin:` gained `bugfix`, `create-feature`, `refactor`, `run-idea-to-prd`, `write-docs` and `link-satellite-app`, each running the workflow of its name.

## Unreleased: fewer skills (171 to 152)

- Removed ten skills nothing pointed to or that repeated others: `decisions-consolidating`, `context-engineering`, `ui-template-building`, `frontend-engineering`, `accessibility-engineering`, `browser-devtools-testing`, `code-simplifying`, `source-driven-developing`, `constraint-driven-developing`, `code-review-receiving`. <!-- renames-skip -->
- Ten small design-system skills of `ui-design` are now one, `design-system-authoring`, with a reference file per part.

## Unreleased: workflows for every job

- No `use-case-` skills any more: `use-case-<name>` is a workflow. Each `/admin:` command runs its workflow directly, and the rules live in `-ing`, rules or soul skills that link back to it (16 new `-ing` skills, for example `web-page-building`, `error-triaging`, `inbox-triaging`).
- Fixed workflows that did not match their skill: `triage-inbox` (order), `write-support-articles` (human review), `refresh-site-ui`, `prd-to-tracker-work`, `curate-wiki`, `product-discovery`, `write-plan`.
- New jobs: `migrate-stored-shape`, `link-satellite-app`, `plan-from-prototype`, `run-design-flow`, `build-component-library`.
- The seven `dev-ex` workflows with no way in got their rules back and a `/admin` command: `wizard`, `scaffold-exercises`, `declutter-cleanup`, `dev-servers`, `feature-map`, `monorepo-health-check`, and `resume-e2e-audit` (now in `qa`, without its repo-specific history).

## Unreleased: the feature workflow runs cleanly

`use-case-create-feature` writes its spec, no longer reviews a design before one exists, and the merge gate stops on a blocking QA or security verdict. A fix made after a gate repeats the steps it touches, and a draft PR with no CI run no longer blocks the QA sign-off. The security gate runs after QA, a step creates the tracker issue when none was given, the prototype reviewer gets Bash to click through prototypes, and under a 'no subagents' budget each required gate asks before it spawns. A declined or stopped gate blocks the merge, verdicts name the head they cover, and the prototype reviewer serves the file on localhost.

## Unreleased: every command has its own use case

- Each `/admin:` command now loads a `use-case-<command>` skill; the pending-names list is empty.
- Command skills renamed to `use-case-<command>`, `reviewing` to `prd-reviewing`. <!-- renames-skip -->
- Removed: `/admin:add-skills` and `/admin:hotfix` (their use-case skills stay), `/admin:whats-next` with its skill and workflow, and the `teaching` skill. <!-- renames-skip -->

## Unreleased: delivery workflows call the process skills

The bugfix, create-feature, refactor and refresh-ui workflows call bug diagnosis, prototype and plan gates, code review, completion evidence, the UI check and shipping as steps. The entry shell now reads and runs these workflow files, and the pre-PR gate reuses a review of the same diff. The routing-doing references no longer cite an implementation skill and prompt templates that are not in the repo, and `use-case-add-content` passes only outputs its steps declare. The rules stay in their skills, and the change's tier still decides which gates run. New aliases: `plan-gate`, `completion-evidence`, `ui-check`. The delivery workflows declare the inputs they use, the `eng` and `eng-reviewer` agents declare their Brief, a role without one takes goal, acceptance, constraints and paths, and the modules map calls a workflow a workflow. `use-case-create-feature` runs the QA sign-off before it ships, the unused `local-servers` alias is gone, and `verification-bug-fixing` no longer points to a reference that points back to it. After review: the feature workflow opens the PR, then runs the QA sign-off (every tier) and the security gate before merging; `use-case-add-content` publishes only on a passing review; the plan and prototype gates get the inputs they declare.

## Unreleased: one naming system for skills

- New `dev-ex:skills-naming-rules`: one type per skill, a checklist for every change, enforced by `tests/cases/51-skill-names.sh` with a list of pending names that only shrinks.
- 35 skills renamed to fit it (the old names are in `scripts/renames.tsv`, plus the common words listed below). <!-- renames-skip -->
- `auth`, `email`, `handoff`, `sign-off`, `ui-done`, `ui-design` are now `auth-rules`, `email-rules`, `handoff-giving`, `sign-off-giving`, `ui-done-rules`, `ui-design-rules`; `decision-artifact`, `create-slides-artifact` are now `decision-artifact-creating`, `slide-artifact-creating`. <!-- renames-skip -->
- New commands `/admin:create-slides-artifact`, `/admin:decision-artifact`, `/admin:handoff`, `/admin:refresh-site-ui`; the site refresh moved from product research to `visual`.

## Unreleased: one set of design principles, mockup builder and reviewer

- `ui-design-builder` and `ui-design-reviewer` are now `mockup-builder` and `mockup-reviewer`, limited to canvas boards and static screens. <!-- renames-skip -->
- The scored principles live in `foundations-rules`, with an ID and a severity each. Builders check against them; reviewers cite them.
- A dimension score is computed from the broken principles (one or two P3 never lower it), and only `reviewing-critique-visual` holds the weights. <!-- renames-skip -->
- `visual-design-reviewer` scores `DESIGN.md` and now preloads the review method it was supposed to use.

## Unreleased: product discovery command

New command `/admin:product-discovery`: runs `use-case-product-discovery` from the `/` menu.

## Unreleased: redesign brief from an approved PRD

New command `/admin:redesign-brief`. `use-case-redesign-brief` takes an optional approved PRD: the audit stays, every requirement is traced, and the deck carries the PRD's screen list and the reuse/change/add table of its drawing.

## Unreleased: design references tools reach the entry shell

- The entry shell now allows Mobbin's read tools from the claude.ai connector as well as a `claude mcp add mobbin` server, and Refero's website and section tools. Before, a connected claude.ai Mobbin exposed no search tool in a session.

## Unreleased: no design before references

- Every design skill and web-page workflow (slides, website, prototype, canvas, UI) now passes one gate, in `design-repository-port`: search Mobbin **and** Refero and record the references before designing. Reviewers treat a missing record on new design as P0. `design-repository` is now a required alias, and the entry shell does the searching.
- The Mobbin and Refero adapters use the official MCP servers instead of fetching web pages; each lists the one-time setup.

## Unreleased: oxlint pack loads again and enforces more rules

- The pack index loads again and registers the hallmark rules; `no-transition-all` catches the spaced and Tailwind forms; `focus-visible-required` is removed.
- New: `no-db-raw`, `no-form-proxy-read`, `no-handler-logging`, `no-import-reexport`, `no-story-meta-title`.
- `prefer-array-methods` now reports `forEach`, which its message already banned.

## Unreleased: create and refresh a web page

Two new commands, `/admin:create-web-page` and `/admin:refresh-web-page`, each with a `visual` skill and workflow. `web-design-rules` gains references for immersive scroll (with code recipes), landing and marketing pages, and art direction; its motion rule now allows one earned scroll scene.

## Unreleased: auq, write-plan, no adopt-skills-library

`/admin:ask-questions` is `/admin:auq` and `/admin:plan` is `/admin:write-plan`, with their workflows. `/admin:adopt-skills-library`, its workflow and the `library-skills-adopting` skill are removed. <!-- renames-skip -->

## Unreleased: design and implementation craft gaps

- Design phase (`ui-design`): variant rules in `designing-prototype`, real rules in `ui-motion-rules`, flow states in `ux-rules`. `prototype-reviewer` and `ui-design-reviewer` now load the same design rules as their builders. <!-- renames-skip -->
- Implementation phase (`engineering`): `frontend-craft-rules` gains `references/finishing.md`, motion building rules, focus after delete and live regions. `eng` and `eng-reviewer` both load it.

## Unreleased: one admin plugin for every command

Install it with `claude plugin install admin@96-toolkit`. `/dev-ex:add-rule` is `/admin:add-rule`, `/dev-ex:add-skills` is `/admin:add-skills`, `/dev-ex:adopt-skills-library` is `/admin:adopt-skills-library`, `/dev-ex:audit-prompts` is `/admin:audit-prompts`, `/dev-ex:find-enforcement-opportunities` is `/admin:find-enforcement-opportunities`, `/documentation:curate-wiki` is `/admin:curate-wiki`, `/engineering:extract-components` is `/admin:extract-components`, `/product-research:create-tracker-issue` is `/admin:create-tracker-issue`, `/product-research:init-product` is `/admin:init-product`, `/product-research:plan` is `/admin:plan`, `/product-research:plan-my-cycle` is `/admin:plan-my-cycle`, `/release:backport` is `/admin:backport`, `/release:hotfix` is `/admin:hotfix`, `/release:promote` is `/admin:promote`, `/release:retarget-branch` is `/admin:retarget-branch`, `/release:ship` is `/admin:ship`, `/session:ask-questions` is `/admin:ask-questions`, `/session:whats-next` is `/admin:whats-next`, `/triage:triage-dependabot` is `/admin:triage-dependabot`, `/triage:triage-inbox` is `/admin:triage-inbox`, `/triage:triage-pr-comments` is `/admin:triage-pr-comments`, `/triage:triage-sentry-nonprod` is `/admin:triage-sentry-nonprod`, `/triage:triage-sentry-prod` is `/admin:triage-sentry-prod`, `/visual:init-design` is `/admin:init-design`. Each loads the owning skill, which runs its plugin's use-case workflow; no other plugin has commands. <!-- renames-skip -->

## Unreleased: verb-first commands, one workflow each

Renamed commands (skills keep their names): `/dev-ex:enforcement-opportunities-finding` is `/dev-ex:find-enforcement-opportunities`, `/dev-ex:library-skills-adopting` is `/dev-ex:adopt-skills-library`, `/dev-ex:prompt-auditing` is `/dev-ex:audit-prompts`, `/dev-ex:skills-organization-adding` is `/dev-ex:add-skills`, `/product-research:issue-tracker-creating` is `/product-research:create-tracker-issue`, `/product-research:plan-braining` is `/product-research:plan`, `/session:asking-questions` is `/session:ask-questions`, `/session:next-optimizing` is `/session:whats-next`. `/dev-ex:adapt-skills-library` and its alias skill are gone: `use-case-adopt-skills-library` replaces them. Every command now dispatches `use-case-<command>.yml` of its own plugin; the release workflows moved from `platform` to `release`. <!-- renames-skip -->

## Unreleased: wiki redesign

- The wiki is organised as plugin-as-library docs areas with browse-by-job home, on-this-page, prev/next, search palette, FAQ/troubleshooting/changelog resources, and styled from the shared `@leobo96/design-system` Tailwind v4 theme. Old URLs still redirect.

## Unreleased: plugins reorganized into feature slices

Plugins are named for what they do and hold their whole slice (commands, agents, skills, workflows). Old plugin ids still resolve through the marketplace `renames` map, but a slash command or agent id now carries its new plugin.

- Commands moved: `/admin:ship`, `/admin:promote`, `/admin:backport`, `/admin:hotfix`, `/admin:retarget-branch` are now `/release:*`; the five `/admin:triage-*` are `/triage:*`; `/admin:add-rule`, `/admin:skills-organization-adding`, `/admin:enforcement-opportunities-finding`, `/admin:prompt-auditing` are `/dev-ex:*`; `/admin:issue-tracker-creating`, `/admin:init-product`, `/admin:plan-my-cycle` are `/product-research:*`; `/admin:curate-wiki` is `/documentation:curate-wiki`; `/admin:extract-components` is `/engineering:extract-components`; `/admin:asking-questions`, `/admin:main`, `/admin:next-optimizing` are `/session:*`. <!-- renames-skip -->
- Agents moved: `souls:<agent>` is now `<plugin>:<agent>` (for example `souls:manager-entry` is `management:manager-entry`, `souls:eng` is `engineering:eng`); update a session-agent setting that names the old id.
- Plugins removed: `admin`, `common`, `application`, `souls`, `ports`, `adapters`, `product`. New: `release`, `triage`, `session`, `delivery`, `integrations`.
- Skill names lost their brand and layer prefixes (`product-eng-auth` is `auth`; `port-tracker` is `tracker-port`; `adapters-linear` is `tracker-linear`). <!-- renames-skip -->

## Unreleased: decision sheets get a general note and a local database

- `decision-artifact`: a «Note» tab (one general note, document `notes/general`) next to the decision cards; answers and notes are stored in the artifact database on the host and on disk locally, with one page code path (`openDb()`).
- `artifact-local-serving`: new `scripts/local-db-server.py` (stdlib, 127.0.0.1 only, `X-Local-Db` header, Host check, documents as `<slug>/db/<collection>/<id>.json`) and `references/local-db-shim.js`; operations `db-open`, `db-read`, `db-write`. `artifact-port` gains `db-open` and `db-read`; `artifact-claude-generating` maps them to `declare_capabilities`, `db_list` and `db_get`. New test case `42-local-db-server.sh`.

## Unreleased: decision artifact is a plan page in the repo's design system

- `decision-artifact` now builds a plan artifact (Piano, Decisioni, Versioni tabs) like a PRD, and takes its look from the repo's design system (Plannix: `DESIGN.md` § Documents and the `fe-common` components) instead of the old PRD artifact's CSS. A correction made in a session updates the skill in that session (new preference 32).

## Unreleased: PostHog adapter uses the real CLI, `hog`

- `posthog-analytics` named a `posthog` npm package that is unpublished (E404) and commands (`posthog events query`, `feature-flags set`) that no PostHog CLI has. It now binds to PostHog's official `hog` (HogQL through `hog query run`, the rest through `hog api call <tool>`), with the sign-in options and the deprecated `posthog-cli` migration. `capture-event` is marked unsupported by the CLI. Checked on `hog` 1.3.3; no calls were made against a project (not logged in).

## Unreleased: artifact adapter and port match the real tools

- `artifact-claude-generating` and `artifact-port` now name the tools as a real session shows them (`mcp__claude-artifacts__publish_files`, `publish_version`, `edit_version`, `get_artifact`, `read_artifact`, `list_artifacts`, `list_files`, comment and db tools), the publish result fields (`slug`, `version`, `url`, `read`), the conflict and `shared_live` rules, and the `CLAUDE_CODE_ARTIFACT` flag behind a missing host. Say "created" or "updated", never "published".

## Unreleased: setup turns on the artifact tools

- `install-settings.py` sets `env.CLAUDE_CODE_ARTIFACT` to `"1"` (in code, because the template holds no `env`), so `setup.py apply --global-settings` and `install-settings.py` enable the artifact tools for new sessions (a launcher that exports 0 left them off). The template's default agent is now `souls:manager-entry` (it named the old `manager-entry:manager-entry` plugin).

## Unreleased: artifact port with a hosted and a local adapter

- New port `artifact-port` (publish-new, update, read, find-mine) behind the `artifact-publishing` alias, chosen by the repo's `Artifacts` key (`Claude artifact` or `Local file`; folder in `Artifacts folder`). New adapter `artifact-local-serving` writes the page to disk; `artifact-claude-generating` and the port fall back to it when the hosted host is not connected.
- `use-case-triage-inbox` publishes its "Decisions for you" page through the port and reports the local path when the host is unavailable. `manager-entry` preloads the port and both adapters.

## Unreleased: dropped the old brand prefix from skills, agents and scripts

- Skill, agent, hook, Grit rule and script names no longer carry the `leo-` prefix: `leo-qa` is the `qa` agent, `leo-use-case-triage-inbox` is `use-case-triage-inbox`, soul skills are `<agent-name>-agent-soul`, and the repo-values convention is `working-with-<repo>`. The brand lives in the marketplace namespace (`96-toolkit`) and the plugin display labels. (renames-skip)
- `scripts/leo.py` is `scripts/toolkit.py`, `leo-index.json` is `index.json` (regenerated by `scripts/build-index.py`), and `scripts/leo-renames.tsv` is `scripts/renames.tsv` with a row for every renamed skill, agent, hook, Grit rule and script. (renames-skip)
- Diagnostic messages from guards and Grit rules are tagged `[96]` instead of `[leo]`. (renames-skip)
- Breaking for vendored copies: a repo that vendored the old names must rename its copies (including `working-with-<repo>` and `.agent-catalog/plugins/core-plugin/`) or run `scripts/apply-renames.py` over them.

## Unreleased: renamed to 96 Toolkit

- The marketplace is now **96 Toolkit** (`96-toolkit`), a dev toolkit of AI plugins by Leonardo Bonaventura; it was `leo-agent-plugins` (renames-skip).
- Plugin ids dropped their `leo-`/`domain-`/`infra-` prefixes and carry branded display labels instead (`leo-domain-qa` → `qa@96-toolkit`, "96 QA"); all plugins are at 1.0.0. The `renames` map in `marketplace.json` records every old id. (renames-skip)
- Breaking: existing installs do not migrate across the marketplace rename. Remove the old marketplace, add this repo again, and reinstall the plugins you use.
- Skill, agent and command names kept their old prefix in this step; dropped in the follow-up entry above.

## Unreleased: wiki default theme light

Wiki viewer template now ships `<html data-theme="light">` so the light theme is the explicit default (no OS preference follow). Both `index.html` rebuilt for `it/` and `en/`.

## Unreleased: wiki charts — no overflow, max-width 100%

- Viewer template: `.diagram svg` now has `max-width: 100% !important; width: auto !important; height: auto !important`; Mermaid's hardcoded `width`/`height` attributes are removed at render time so CSS takes effect.
- org-model (it + en): all charts use `flowchart TB`, short labels, subgraphs with `direction TB`, max ~8 nodes per subgraph.
- tech-lead-and-routing (it + en): RouteTo subgraph with short labels.

## Unreleased: wiki guidelines — theme, language folders, responsive charts

`leo-wiki-guidelines` updated with all wiki directives: clear theme as default (no OS preference follow), every language in its own folder (`docs/wiki/it/`, `docs/wiki/en/`), charts responsive (`max-width: 100%`, `flowchart TB` preferred, short labels, subgraphs), chart as main way to explain concepts with words serving the chart. <!-- renames-skip -->

## Unreleased: wiki: clear theme default, it/ and en/ language folders

Wiki viewer: default theme is light (no longer follows OS preference); every language lives in its own folder (`docs/wiki/it/`, `docs/wiki/en/`), root `index.html` redirects to Italian. Viewer template: charts always fit the container (`max-width: 100%`), `indexFor` always includes the language prefix. All `index.html` rebuilt (16 pages per language).

## Unreleased: wiki guidelines — chart size fits the page

`leo-wiki-guidelines` updated: charts must fit the page width (38rem measure), labels kept short with `<br/>` line breaks, no long node text that overflows, subgraphs used to group instead of wide flat nodes. <!-- renames-skip -->

## Unreleased: curate-wiki and rebuild-wiki follow wiki-guidelines <!-- renames-skip -->

`leo-curate-wiki` and `leo-rebuild-wiki` rewritten chart-first: every page that explains a concept, flow, structure or relationship opens with a Mermaid diagram; words serve the chart, never replace it. Both skills follow `leo-wiki-guidelines` (standfirst, sentence case, max ~10 nodes, no `timeline`, index pointers on one line, viewer rebuilt once after all writes). <!-- renames-skip -->

## Unreleased: product flow, entry flow with bugfixes to QA, librarian builder/reviewer, architecture as charts

The manager-product now owns a ten-step product flow through the new `leo-use-case-product-flow-coordination` skill: specs → specs-review → visual-design completeness → design-canvas → design-canvas-review → design-prototype → design-prototype-review → coder → coder-review → ship gate. Every step is brief in, report + artifact out; the manager writes briefs, collects reports, and never does the step's work. <!-- renames-skip -->

The entry flow is use-case driven: a new feature is routed to the manager-product (leo-ux-researcher + flow-coordination skill), then QA, security and documentation. A bugfix instead goes directly to QA (`quality-gate` alias → `leo-agentic-qa`), skipping the manager-product entirely. <!-- renames-skip -->

`leo-domain-documentation` renamed to `leo-agentic-librarian` with builder (`leo-librarian-builder`) and reviewer (`leo-librarian-reviewer`) agents; common skills (`leo-curate-wiki`, `leo-docs-governance`) live in the skills folder. <!-- renames-skip -->

ARCHITECTURE.md rewritten with Mermaid charts as the main way to explain concepts; words serve the charts.

## Unreleased: all skills follow [plugin]-[skill-name] convention

Every skill directory across all 15 plugins renamed to follow the `[plugin-name]-[skill-name]` convention. In particular `leo-domain-shared` skills renamed from `leo-comms-*` / `leo-shared-*` to `leo-domain-shared-*`, `leo-manager-entry` skills from `leo-entry-*` to `leo-manager-entry-*`, `leo-agentic-manager-product` skills from `leo-product-*` to `leo-agentic-manager-product-*`, `leo-agentic-platform` from `leo-platform-*`, `leo-agentic-qa` from `leo-qa-*`, `leo-agentic-security` from `leo-security-*`, `leo-infra-adapters` from `leo-repo-adapter-*` to `leo-infra-adapters-*`, `leo-infra-administration` from `leo-admin-*`, `leo-domain-dev-ex` from `leo-dev-ex-*`, `leo-domain-management` from `leo-entry-*` / `leo-shared-*` to `leo-domain-management-*`, `leo-agentic-copywriter` from `leo-copywriter-*`, `leo-domain-visual` from `leo-visual-*`. All eval directories, registry aliases, modules, marketplace, settings, tests, docs and wiki updated accordingly. Residual `leo-shared-engineer-roles` eval removed. <!-- renames-skip -->

## Unreleased: copywriter → leo-agentic-copywriter, builder + reviewer agents, product-maintain removed <!-- renames-skip -->

`leo-repo-copywriter` renamed to `leo-agentic-copywriter`. New agents `leo-copywriter-builder` and `leo-copywriter-reviewer` created in `plugins/leo-agentic-copywriter/agents/`, each preloading its matching skill (`leo-copy-building`, `leo-copy-reviewing`). Agent `leo-product-maintain` deleted from `leo-application`; its `maintainer` capability alias now resolves to `leo-manager-entry` in the registry. <!-- renames-skip -->

## Unreleased: repo-vocabulary → leo-port-vocabulary, adapters-vocabulary <!-- renames-skip -->

`leo-manager-entry-repo-concepts` renamed to `leo-port-vocabulary` (lives in `leo-manager-entry/skills/`). New `leo-infra-adapters-vocabulary` skill lives in `leo-infra-adapters/skills/` and maps adapter-specific concept keys (Linear project key, Sentry org slug, Intercom workspace id) that the repo binds once via `.claude/repo-values.json`. Registry alias `repo-vocabulary` now resolves to `leo-port-vocabulary`; new alias `adapters-vocabulary` resolves to `leo-infra-adapters-vocabulary`. Both are knowledge aliases: `repo-vocabulary` is required, `adapters-vocabulary` is optional. <!-- renames-skip -->

## Unreleased: prod-ops → leo-application, librarian → leo-agentic-librarian, skill naming convention <!-- renames-skip -->

`leo-agentic-prod-ops` renamed to `leo-application`; all its skills renamed to `leo-application-*` convention. `leo-domain-documentation` renamed to `leo-agentic-librarian`; all its skills renamed to `leo-agentic-librarian-*`. All eval directories renamed to match skill names. All skills across the repo now follow the `[plugin-name]-[skill-name]` naming convention. <!-- renames-skip -->

`leo-application` keeps agent `leo-product-maintain` and skills `leo-application-*` (triage, error monitoring, support articles). `leo-agentic-librarian` keeps skills `leo-curate-wiki` and `leo-docs-governance`. <!-- renames-skip -->

Previous entries below.
## Unreleased: leo-manager-entry owns the registry (composition root) <!-- renames-skip -->

`leo-manager-entry` is now the single session agent and the composition root: entry shell and tech lead fused into one, plus the alias table, modules map and repo vocabulary. It holds the session tools and permissions, sizes and routes, is the only outside-system caller, and coordinates code review and QA sign-off. No separate tech-lead or registry plugin remains. Port skills (`leo-manager-entry-port-*`) live in `leo-manager-entry/skills/`; real adapter skills (`leo-repo-adapter-*`) live in `leo-infra-adapters`, linked to `leo-manager-entry` (the only caller). The `leo-adapters` and `leo-registry` plugins are deleted. Management skills (`leo-assign-issue`, `leo-manager-entry-manager-onboard`) move into `leo-common`. The registry `router` alias now resolves to `leo-manager-entry`; port aliases (`tracker`, `support-inbox`, `error-monitor`, `library-docs`) resolve to `leo-manager-entry`. Default agent is `leo-manager-entry:leo-manager-entry`. <!-- renames-skip -->

Version bumps: `leo-manager-entry` 0.14.0, `leo-infra-adapters` 0.1.0. <!-- renames-skip -->

## Unreleased: every agent is a function — brief in, report out
The brief -> computation -> report contract, prototyped on `leo-eng` and approved, is rolled out to all fifteen agents. `## Brief` is now a mandatory agent-file section (Scope/Lanes/Brief/Never/Report/Handoff, test 38): the input signature is owned by the callee, with a common envelope (Intent, Goal, Inputs, Constraints, Acceptance, Outside data, Transport and tier) and role-specific fields only where the work needs them (reviewer independence, gate evidence, platform rollback, prototype flow states). A required field that is missing and underivable returns a `blocked` report instead of a guess; tier S keeps a one-line brief. Every `## Report` is a declared field list, outcome first. The same signature holds on both transports: impersonating writes the brief block before opening the role and the report block at close (`leo-shared` 0.11.0, impersonate protocol and routing aligned — routing owns tier/plan/budget, the agent file owns the fields). `leo-manager-entry` 0.12.0 makes adapter ownership explicit in its signature: adapters stay a library with no brief or judgement, the orchestrator is their only caller, roles hold no outside tool, `Outside data` goes in briefs, `Outside requests` are applied and logged as `Outside writes`; `docs/raw_sources/adapters.md` corrected to the true CLI-first state. Versions: `leo-product` 0.13.0, `leo-dev-ex` 0.7.0, `leo-platform` 0.6.0, `leo-prod-ops` 0.5.0, `leo-qa` 0.8.0, `leo-security` 0.5.0. The meat-proxy audit gains brief-completeness and report-shape compliance columns. No agent is created or aggregated; agent-as-interface is unchanged — this is its communication flow made explicit. <!-- renames-skip -->

## Unreleased: the user's agent is the interface
Applied the 2026-12-12 design from Kent C. Dodds' "Nobody Wants to Use Your Agent" thesis, inverted for a repo that is part of the user's own agent. Workstream A: `leo-index.json` at the repo root, the generated machine-readable projection of the registry (66 aliases with type, module kind and target path, plus every skill, command and agent), built by `scripts/leo-build-index.py` (`--check` fails when stale) and read through the thin read-only CLI `scripts/leo.py` (`list`, `resolve`, `show`, `--json`), so an agent outside Claude Code and Hermes discovers capabilities without the person pasting files; no MCP server until a named consumer exists. Test case 40 covers staleness, resolution and filtering. Workstream B: the role-facade meat-proxy audit instrument (`docs/raw_sources/audit-2026-12-12-role-facade-meat-proxy.md`) — protocol, empty table for ten real dispatches, decision criteria written before the data; reviewers and sign-off gates excluded, no architecture change on a hypothesis. Workstream C: `leo-product` 0.12.0 — `leo-product-ux-research-idea-to-prd` now requires every AI feature spec to name what the user's own agent can call (authenticated API, MCP, CLI, experimental in-page surface) with auth scopes, idempotency and an audit log before any chat UI is designed, an in-app agent only with its justification on record, as a standing decision card (`references/agent-interface.md`). No agent is created or aggregated. <!-- renames-skip -->

## Unreleased: leo-visual plan closure, coherence and wiki <!-- renames-skip -->
Phase 5 closes the leo-visual plan locally: final coherence pass over versions in all three places for the sixteen plugins, registry aliases and command list, modules and feature-map counts, and old skill names at zero outside the rename chain, changelog and wiki. The wiki is curated to the sixteen-plugin organisation (org model, product team, DevEx, platform and index, Italian and English) and the viewer regenerated with the librarian build script. Suite: 815 passed, one known environmental failure in configure-tools stat formatting. <!-- renames-skip -->

## Unreleased: PRODUCT.md and DESIGN.md init (three-layer context)
Phase 4.5 adds the two context-init skills of the three-layer model (context -> visual identity -> surface discipline). `leo-product` 0.11.0 gains `leo-product-ux-research-init-product-context`: PRODUCT.md as the context layer consumed by web, slide, UI and copy - audience and jobs, surfaces with declared Persuade/Read/Experience/Operate modes per section, proof ledger tied to real evidence, constraints, anti-goals, success signals - with the canonical common init protocol (inspect and infer first, ask only qualitative gaps, `[DA COMPILARE: ...]` placeholders instead of invented facts, update never regenerate, validate, register in repo keys, independent review) and a template proven on a real personal-site PRODUCT.md. `leo-visual` 0.6.0 gains `leo-domain-visual-init-design-context`: DESIGN.md as the visual identity layer - machine-readable token frontmatter extracted verbatim from code, canonical body, named rules, divergences recorded with code winning, dormant tokens declared, contrast computed numerically - promoting the design-md reference formerly in canvas-spec (Impeccable attribution carried) and consuming the common protocol through the new `product-context` alias instead of forking it. New `design-context` and `product-context` knowledge aliases (`leo-registry` 0.7.0); web sequence is PRODUCT.md then DESIGN.md. Both builders hand off to existing parallel reviewers (visual review for DESIGN.md, PM/design review for PRODUCT.md); no agent is created. Personal commands `leo-init-product` and `leo-init-design` are pure aliases in `leo-admin` 0.7.0. <!-- renames-skip -->

## Unreleased: one knowledge-entry skill in leo-dev-ex <!-- renames-skip -->
`leo-dev-ex` 0.6.0 merges the three confusing knowledge-entry skills into `leo-domain-dev-ex-add-skills-to-organization` (plural, rename chain applied): one skill, four modes by input — place a skill or set in its owning plugin and role agent, fold a structured rule corpus into owning skills' references, extract knowledge from an external package (read the real source, reformulate principles, NOTICE attribution with verified license, leave scripts/hooks/catalogues behind, classify by discipline, pair every builder with its parallel reviewer, hierarchy by evidence), and add one rule bullet including PR review comments into rules (script and execution references carried over). Common guard rails are declared once: one home per piece of knowledge, generic-first, ask never guess, dry-run before applying, third-party vendored never as-is, user-invoked sources mined not copied, never commit. Personal commands are exactly two pure aliases in `leo-admin` 0.6.0: `leo-add-rule` and `leo-add-skills-to-organization`; the fold-corpus command is removed, not kept as an alias. The parallel-reviewer invariant is now also in the agent-creation checklist (`agent-skeletons.md`). No agent is created or aggregated; dev-ex agents keep their lanes, now pointing at the one skill. <!-- renames-skip -->

## Unreleased: product review is the visual review potentiated
`leo-visual` 0.5.0 generalises the parallel reviewer into the shared visual critique base for every surface: mode Operate joins Persuade/Read/Experience with its own dimension weights (affordance and density up, brand down), floor gates unchanged, conventional Operate layout never a Reflex hit, and the base alone never issues a full product verdict on app UI. Absorbed into the base from the product reviewer: unslop subtract/point-of-view pass, Persuade craft checks, judgment tells, measurable visual thresholds and the intensity dial, with gstack/Elaya and emil mechanism credits in NOTICE. `leo-product` 0.10.0 consumes the base through the `visual-review` alias: design score = round(0.5·U + 0.5·V), the letter-graded craft engine retired, corpus kept as canvas board evidence feeding the base dimensions, STATES/completeness/PRD traceability and the task floor staying Operate-specific, unslop-design and craft-audit reduced to pointers. Prototype review is the same product review exercised on behaviour: the prototype reviewer returns U and V, anti-halo order and mechanics-ledger boundaries unchanged. Conflicts resolved in the base's favour: eyebrow waivable on the record, measure guided by the column, one scoring engine. No agent created or aggregated. <!-- renames-skip -->

## Unreleased: prototype review owns the visual score
`leo-product` 0.9.0: the prototype review is the visual review potentiated by behaviour, not a disjoint lens. When an interactive prototype exists, `leo-prototype-reviewer` owns the whole usability score — rendered lens (H1/H2/H4/H6/H8, hierarchy, spacing, typography, surfaces) judged through the real states (loading, empty, error, success, long content, narrow viewport) plus the behavioural heuristics (H3/H5/H7/H9/H10), visual pass written before the behavioural vote (anti-halo), foundations loaded through the visual aliases. Superior evidence replaces the stills and is never averaged with them: U comes entirely from the prototype reviewer's ten scores. `leo-ui-designer-reviewer` keeps spec completeness, PRD traceability and canvas↔prototype drift when the lens runs, and the rendered lens as before when it does not. Independence, mechanics-ledger and code-lens boundaries unchanged; the agents do not aggregate — hierarchy by evidence. <!-- renames-skip -->

## Unreleased: leo-visual parallel reviewer <!-- renames-skip -->
`leo-visual` 0.4.0 gains `leo-visual-critique-review`, the parallel reviewer for web and slide output (the builder/reviewer invariant applied to the library): fresh-context judgement of communication surfaces only, modes Persuade/Read/Experience declared per section before scoring, cold hero/cover pass, mirror test and concept veto ahead of execution scores, tiered Floor/Reflex/Finish gates with waivers verified in the decision log, seven-dimension critique, floor-gated score with the product reviewer's bands, qualitative blockers put to the user before the fix handoff. Mechanisms extracted and rewritten in this repo's words with NOTICE attribution from Impeccable (detector taxonomy as stable rule ids with explicit, scoped, reasoned ignores and stale-ignore reporting; no engine or hooks), designer-skills visual-critique (seven dimensions as observation/problem/fix) and huashu-design (facts-only lint in red/yellow/collision tiers, look-ledger collision, concept veto). Web and slide skills now hand off through the new `visual-review` knowledge alias (`leo-registry` 0.6.0); Operate surfaces still go to the product design reviewer. No agent is created. <!-- renames-skip -->

## Unreleased: leo-visual slide design skill <!-- renames-skip -->
`leo-visual` 0.3.0 gains `leo-slide-design-rules`: decks and presentations on a fixed canvas (sequence, action titles, diagram-first evidence, distance legibility, pacing, speaker notes, facts-only lint), explicitly not a landing page or app UI. The slide design references formerly vendored in the comms slides skill (clarity, layout, storytelling, common mistakes, diagrams, illustrations, with their MIT licences and banners) move into the new skill unchanged; `leo-comms` 0.2.0 keeps audience, message, design-system resolution and artifact mechanics, and consumes slide design through the new `slide-design` knowledge alias (`leo-registry` 0.5.0). Mechanisms extracted and rewritten in this repo's words with NOTICE attribution from huashu-design (directions as real artefacts, borrow-one-layer from a measured reference, brand assets before colour values, facts-only lint with no aesthetic score, look ledger); Anthropic canvas-design is deliberately excluded (poster doctrine, toxic for informative decks) and the informative-slide rules are written in-house. No agent is created; deck output goes to independent review and the parallel visual reviewer lands in phase 4. <!-- renames-skip -->

## Unreleased: leo-visual web design skill <!-- renames-skip -->
`leo-visual` 0.2.0 gains `leo-web-design-rules`: web surfaces a visitor reads or acts on (landing, pricing, docs, blog, portfolio, personal site), explicitly not app UI or dashboards. It absorbs the `marketing-pages.md` seed from foundations and extracts principles, rewritten in this repo's words with NOTICE attribution, from Hallmark (tiered Floor/Reflex/Finish gates with recorded waivers, material inventory, job anatomy, mirror test, redesign preservation), Taste Skill (kind taxonomy deciding effect eligibility, copy before markup, plan by screens, fake-data privacy), Anthropic frontend-design (five default clusters, counterfactual plan test) and Impeccable (Persuade/Read/Experience surface modes, hybrids per section, refinement vs redesign); responsive/SEO/share rules are written in-house where the audited packages had a gap. New `web-design` knowledge alias (`leo-registry` 0.4.0); foundations no longer carries marketing pages. No agent is created; output goes to independent review and the parallel visual reviewer lands in phase 4. <!-- renames-skip -->

