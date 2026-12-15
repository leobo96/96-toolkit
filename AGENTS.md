# Repo

## Orchestrator

- **Base branch:** main
- **Related-test command:** bash tests/run.sh
- **Typecheck command:** n/a - no typechecked code
- **CI wait policy:** advisory

## Skill naming and plugin convention

- Skill names are `leo-<skill-name>`, not `leo-<plugin-name>-<skill-name>`.
- One skill per folder; plugin membership is declared by location, not by name prefix.
- Plugin names follow three layers:
  - `leo-domain-*` — core orchestratable skills (copywriting, dev-ex, documentation, engineering, management, platform, ports, product-research, product, qa, security, shared, ui-design, visual). These are the atomic capabilities that use cases compose.
  - `leo-application` — use-case workflows that orchestrate domain skills. All use-case skills are named `leo-use-case-*` (e.g. `leo-use-case-triage-inbox`, `leo-use-case-prod-error-triage`).
  - `leo-infra-*` — cross-repo adaptation plumbing (adapters, administration, guard, souls). These adapt the repository to work in a different host repository (e.g. Plannix).

## Agent naming and soul skills

- Agents are lean composition layers; their description and rules are delegated to the `leo-<agent-name>-soul` skill inside the `leo-infra-souls` plugin.
- The agent file in `plugins/leo-infra-souls/agents/` preloads the matching `leo-<skill-name>` skills from their owning domain plugins.
- Skill names describe **capabilities**, never roles. A role (for example `leo-ux-researcher`) is not a skill: it is delegated to a `leo-<role-name>-soul` skill inside `leo-infra-souls`, which preloads the capability skills the role needs.

## Workflows

- Use-case workflows live in `plugins/leo-application/workflows/*.yml`. A workflow is a DAG of skill invocations with declared `inputs`, `outputs`, `depends_on`, `timeout`, `retries` and `on_failure`.
- The orchestrator reads workflow definitions, resolves skill aliases through `plugins/leo-domain-management/registry.md`, reads each skill's input/output schema from `SKILL.md` frontmatter, and executes steps sequentially or in parallel based on `depends_on`.
- Workflows are brief-in, report-out: every step receives a structured brief and returns a structured report. Skills never execute outside calls directly; they return `outside_requests` that the orchestrator fulfills.

## Machine-readable skill contract

- Every `SKILL.md` frontmatter includes a `capabilities` block declaring `inputs`, `outputs`, `preconditions`, `effects` and `eval`.
- The orchestrator reads this frontmatter (not prose) to validate that preconditions are met before dispatching a skill, and to parse structured input/output between steps.
- Admin commands keep their `disable-model-invocation: true` and are thin aliases pointing at the skill that holds the rules.
