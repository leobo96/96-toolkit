---
name: leo-adapters-vocabulary
description: Use when a skill or agent names an adapter-specific concept such as the Linear CLI command, the Sentry API endpoint, the Intercom access token, or any adapter-specific key, or when a key it needs is not defined in the adapter vocabulary.
allowed-tools: ''
user-invocable: false
capabilities:
  inputs:
  outputs:
    - name: result
      type: string
      description: Result of the skill execution
  preconditions:
  effects:
    - asks_user: true
      writes_outside: false
  eval:
    pass_criteria:
      - Skill completes without error
      - Output matches expected format
    timeout: 60
---


# Adapter Vocabulary

Skills in this plugin name adapter concepts (`Linear project key`, `Sentry org slug`, `Intercom workspace id`), never repo concepts (Base branch, Tracker, Typecheck command). The repo binds each adapter concept to its own tool or value once, so the same adapter skill works in any repo. `references/concepts.md` lists every adapter concept, its key, an example and who reads it.

## Where a value comes from
1. The `## Adapters` section of the repo's instructions file (`AGENTS.md`, else `CLAUDE.md`), as `- **Key:** value` lines, for the few adapter keys every session needs. Then `.claude/repo-values.json`, a flat `{"Key": "value"}` map for the rest, read on demand and not loaded into context. The instructions file wins when both define a key.
2. A personal preference (saved memory or the personal CLAUDE.md) for personal adapter values such as a read-only cloud profile or a personal Linear project key. It wins over the repo for those.
3. Nothing: the protocol below.

## A key is undefined
Never guess a tool, a branch or a command from habit.
- **The invoked skill's purpose needs it** (the tracker skill needs `Linear project key`, the error-monitor skill needs `Sentry org slug`): stop. Look for evidence in the repo (lockfile, workflows, remote branches, config), then ask once with ask-user: 2-4 candidate values with the best-evidenced first, plus Other. Include where to save in the same ask: the adapter vocabulary (a key already in the instructions file's `## Adapters` is updated there; a new key goes to `.claude/repo-values.json`, created if missing) or personal memory (not committed; the default for personal values such as a cloud profile or a personal Linear project key). Save it there and carry on.
- **The key only gates an optional step** (`Linear project key` for the tracker back-port): the capability is off. Skip the step and say so in one line.
- **Policy keys** (`references/concepts.md` → Policy keys) always have a default; never ask.
- **Headless run** (no one to ask): list the key under OPEN_QUESTIONS in the final report and skip only the step that needs it.

## Writing a skill against the adapter vocabulary
- Name the concept by its key in backticks. Put examples in the concept table, not in the skill.
- Open the skill with the keys it needs in one line, so the protocol above can run before any work.
- A repo-specific skill or reference only holds values and rules the vocabulary cannot express. Values go in the repo's vocabulary, in `.claude/repo-values.json` or in its overlay skill; a rule that two repos would share goes in the generic skill.
- A skill that needs a concept not in the table adds its row in the same change. Add a concept when a second skill needs it.
- Generic skills name no product. The regression suite scans every generic skill for product names.
