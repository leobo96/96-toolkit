---
name: leo-main
description: Use when starting or resuming the main body of work in a session — confirm the base branch and the current main task, then name the single next action on it. Report-only.
allowed-tools: ''
user-invocable: false
capabilities:
  inputs:
    - name: base_branch
      type: string
      required: true
      description: The base branch name
  outputs:
    - name: report
      type: string
      description: Structured report with outcome, findings, and recommendations
  preconditions:
  effects:
    - asks_user: false
      writes_outside: false
  eval:
    pass_criteria:
      - Skill completes without error
      - Output matches expected format
    timeout: 60
---


# Main work

Report-only. Confirm the session's main line of work and name the next action on it; never edit anything.

## Steps
1. Read the session's instructions file (`AGENTS.md`, then `CLAUDE.md`) for current context.
2. Confirm the `Base branch` key from the repo vocabulary.
3. State the current main task and the single next action on it.
4. If there is genuinely nothing to do, say so and offer to pick a new task; otherwise do not ask.

## Output
- Base branch: <name>
- Main task: <one line>
- Next action: <one concrete action, startable in under two minutes, with a time estimate>
