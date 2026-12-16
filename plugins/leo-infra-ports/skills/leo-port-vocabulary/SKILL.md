---
name: leo-port-vocabulary
description: Use when a skill or agent names a repo-specific concept such as the base branch, tracker, error-monitoring tool or typecheck command; stops and asks once if the key is undefined.
allowed-tools: ''
user-invocable: false
capabilities:
  inputs:
    - name: base_branch
      type: string
      required: true
      description: The base branch name
  outputs:
    - name: result
      type: string
      description: Result of the skill execution
  preconditions:
    - skill: leo-infra-adapters-vocabulary
      reason: References leo-infra-adapters-vocabulary in skill body
  effects:
    - asks_user: true
      writes_outside: false
  eval:
    pass_criteria:
      - Skill completes without error
      - Output matches expected format
    timeout: 60
---


# Vocabulary

Skills in this plugin name concepts (`Base branch`, `Tracker`, `Typecheck command`), never products (Linear, Sentry, pnpm, `staging`). The repo binds each concept to its own tool or value once, so the same skill works in any repo. Terms are defined in the adapter vocabulary (`leo-infra-adapters-vocabulary`, `references/concepts.md` there), which is the single source of truth used by the manager entry.

## Where a value comes from
1. The `## Orchestrator` section of the repo's instructions file (`AGENTS.md`, else `CLAUDE.md`), as `- **Key:** value` lines, for the few keys every session needs. Then `.claude/repo-values.json`, a flat `{"Key": "value"}` map for the rest, read on demand and not loaded into context. The instructions file wins when both define a key. `hooks/leo-lib.sh` reads both (`leo_repo_value`, `leo_repo_token`, `leo_repo_list`); `scripts/setup/leo-setup.py` writes both.
2. A personal preference (saved memory or the personal CLAUDE.md) for personal values such as a read-only cloud profile or the base branch. It wins over the repo for those.
3. Nothing: the protocol below.

## A key is undefined
Never guess a tool, a branch or a command from habit.
- **The invoked skill's purpose needs it** (the triage skill needs `Error monitoring`, a git-flow skill needs `Base branch`): stop. Look for evidence in the repo (lockfile, workflows, remote branches, config), then ask once with ask-user: 2-4 candidate values with the best-evidenced first, plus Other. Include where to save in the same ask: the repo's vocabulary (a key already in the instructions file's `## Orchestrator` is updated there; a new key goes to `.claude/repo-values.json`, created if missing) or personal memory (not committed; the default for personal values such as a cloud profile or a personal base-branch preference). Save it there and carry on.
- **The key only gates an optional step** (`Integration branch` for the back-port, `Release branch` for promotion): the capability is off. Skip the step and say so in one line.
- **Policy keys** (adapter vocabulary `references/concepts.md` → Policy keys) always have a default; never ask.
- **Headless run** (no one to ask): list the key under OPEN_QUESTIONS in the final report and skip only the step that needs it.

## Writing a skill against the vocabulary
- Name the concept by its key in backticks. Put examples in the adapter vocabulary's concept table, not in the skill.
- Open the skill with the keys it needs in one line, so the protocol above can run before any work.
- A repo-specific skill or reference only holds values and rules the vocabulary cannot express. Values go in the repo's vocabulary, in `.claude/repo-values.json` or in its overlay skill; a rule that two repos would share goes in the generic skill.
- A skill that needs a concept not in the table adds its row in the adapter vocabulary (`leo-infra-adapters-vocabulary`, `references/concepts.md`). Add a concept when a second skill needs it.
- Generic skills name no product. The regression suite scans every generic skill for product names.