# Repo

## Orchestrator

- **Base branch:** main
- **Related-test command:** bash tests/run.sh
- **Typecheck command:** n/a - no typechecked code
- **CI wait policy:** advisory

## Skill naming

- Skill names are `leo-<skill-name>`, not `leo-<plugin-name>-<skill-name>`.
- One skill per folder; plugin membership is declared by location, not by name prefix.

## Agent naming and soul skills

- Agents are lean composition layers; their description and rules are delegated to the `leo-<agent-name>-soul` skill inside the `leo-infra-souls` plugin.
- The agent file in `plugins/leo-infra-souls/agents/` preloads the matching `leo-<skill-name>` skills from their owning domain plugins.
- Skill names describe **capabilities**, never roles. A role (for example `leo-ux-researcher`) is not a skill: it is delegated to a `leo-<role-name>-soul` skill inside `leo-infra-souls`, which preloads the capability skills the role needs.
