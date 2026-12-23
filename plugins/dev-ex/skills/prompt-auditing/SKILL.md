---
name: prompt-auditing
description: "Use when auditing session logs for prompts the user always answers the same way, or making the orchestrator ask less: finds options accepted every time, manual approvals, one-word replies and hook denials, delivers an HTML report with the findings and proposed edits. Applies nothing."
user-invocable: false
allowed-tools: ''
capabilities:
  inputs:
  outputs:
    - name: result
      type: string
      description: Result of the skill execution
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

Asked to do this task itself (not loaded only for its rules): run `../../workflows/use-case-audit-prompts.yml` (from this skill's folder) in `depends_on` order. These rules govern its steps and win on a conflict; a step naming this skill, or an alias of it, means these rules, so do not load it again.

# Audit prompts

Goal: fewer prompts to the user, by deciding silently where the answer never changes, and by fixing what causes wasted turns. The expected result is an HTML report (an artifact page), not an action: the run ends when the report is created and its link is given. Read-only: never edit settings, playbooks or agents in this run, and do not ask which edits to apply. Edits happen only in a later, separate request where the user names the proposals to apply.

## Steps

see `references/audit-prompts-execution.md`.

## Limits

- Counts are per label or per session; raw line counts are inflated by resumed sessions.
- Never allowlist writes (for example `save_issue`) or interpreters just because they are frequent.