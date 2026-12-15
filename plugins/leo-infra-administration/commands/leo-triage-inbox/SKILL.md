---
name: leo-triage-inbox
description: Use when running the `leo-use-case-triage-inbox` skill by command. Alias for that skill — see it for full rules, steps and output.
argument-hint: "[--since 7d]"
disable-model-invocation: true
capabilities:
  inputs:
    - name: --since
      type: string
      required: false
      description: --since 7d
  outputs:
    - name: result
      type: string
      description: Result of the skill execution
  preconditions:
    - skill: leo-use-case-triage-inbox
      reason: References leo-use-case-triage-inbox in skill body
  effects:
    - asks_user: false
      writes_outside: false
  eval:
    pass_criteria:
      - Skill completes without error
      - Output matches expected format
    timeout: 60

---

Alias for `leo-use-case-triage-inbox`.
