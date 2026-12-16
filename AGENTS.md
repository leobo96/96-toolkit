# Repo

## Orchestrator

- **Base branch:** main
- **Related-test command:** bash tests/run.sh
- **Typecheck command:** n/a - no typechecked code
- **CI wait policy:** advisory

## Skill naming and plugin convention

- Skill, agent, hook and script names carry no brand prefix: `<skill-name>`, not `<plugin-name>-<skill-name>`. The brand lives in the marketplace namespace (`96-toolkit`) and the plugin `displayName` labels. An admin command may share a bare name with a skill in another plugin (`auq`, `main`, `whats-next`, `create-tracker-issue`); the plugin namespace distinguishes them, and `curate-wiki` is both a skill and its command alias inside `admin`.
- One skill per folder; plugin membership is declared by location, not by name prefix.
- Plugin ids are descriptive, with the brand carried by the marketplace namespace and the `displayName` label (`qa@96-toolkit`, "96 QA"). Conceptually they still follow three layers:
  - Domain plugins (`copywriting`, `dev-ex`, `documentation`, `engineering`, `management`, `platform`, `ports`, `product-research`, `product`, `qa`, `security`, `common`, `ui-design`, `visual`) — core orchestratable skills, the atomic capabilities that use cases compose.
  - `application` — use-case workflows that orchestrate domain skills. All use-case skills are named `use-case-*` (e.g. `use-case-triage-inbox`, `use-case-prod-error-triage`).
  - Infra plugins (`adapters`, `admin`, `guard`, `souls`) — cross-repo adaptation plumbing. These adapt the repository to work in a different host repository (e.g. Plannix).

## Agent naming and soul skills

- Agents are lean composition layers; their description and rules are delegated to the `<agent-name>-agent-soul` skill inside the `souls` plugin.
- The agent file in `plugins/souls/agents/` preloads the matching `<skill-name>` skills from their owning domain plugins.
- Skill names describe **capabilities**, never roles. A role (for example `ux-researcher`) is not a skill: it is delegated to a `<role-name>-agent-soul` skill inside `souls`, which preloads the capability skills the role needs.

## Workflows

- Use-case workflows live in `plugins/application/workflows/*.yml`. A workflow is a DAG of skill invocations with declared `inputs`, `outputs`, `depends_on`, `timeout`, `retries` and `on_failure`.
- The orchestrator reads workflow definitions, resolves skill aliases through `plugins/management/registry.md`, reads each skill's input/output schema from `SKILL.md` frontmatter, and executes steps sequentially or in parallel based on `depends_on`.
- Workflows are brief-in, report-out: every step receives a structured brief and returns a structured report. Skills never execute outside calls directly; they return `outside_requests` that the orchestrator fulfills.

## Machine-readable skill contract

- Every `SKILL.md` frontmatter includes a `capabilities` block declaring `inputs`, `outputs`, `preconditions`, `effects` and `eval`.
- The orchestrator reads this frontmatter (not prose) to validate that preconditions are met before dispatching a skill, and to parse structured input/output between steps.
- Admin commands keep their `disable-model-invocation: true` and are thin aliases pointing at the skill that holds the rules.

## Agent manifest and contract

- Agent manifests live in `plugins/souls/agents/<agent-name>.md` and are validated against `schemas/agent.schema.json`.
- Each manifest declares `name`, `description`, `model`, `tools`, `skills` (preloaded capabilities), plus optional `soul_skill`, `reports_to`, `can_spawn`, `disallowed_tools` and `impersonation_mode`.
- The full rules for each agent live in its soul skill: `plugins/souls/skills/<agent-name>-agent-soul/SKILL.md`.
- The agent registry (`plugins/souls/registry.md`) maps every agent to its soul skill, reporting line, spawn permission and preloaded skills.
- Agents exchange structured briefs and reports per `schemas/handoff.schema.json`:
  - **Brief** (input): agent, task, acceptance criteria, context, allowed tools, timeout, outside_requests_allowed.
  - **Report** (output): status (done/partial/blocked/needs_context), outcome, changed files, checks, unverified items, open risks, artifacts, outside_requests, next_steps, asks_user.
- Agent state persists across turns in `.hermes/agents/<agent-name>/state.json` (template in `plugins/souls/references/agent-state-template.md`).
- Outside requests in reports are fulfilled by the orchestrator through infra adapters — agents never call adapters directly.

