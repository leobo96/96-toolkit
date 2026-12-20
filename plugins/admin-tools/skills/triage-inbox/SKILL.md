---
name: triage-inbox
  user-invocable: true
description: Use when running the `use-case-triage-inbox` skill by command. Alias for that skill — see it for full rules, steps and output.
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
    - skill: use-case-triage-inbox
      reason: References use-case-triage-inbox in skill body
  effects:
    - asks_user: false
      writes_outside: false
  eval:
    pass_criteria:
      - Skill completes without error
      - Output matches expected format
    timeout: 60

---

Alias for `use-case-triage-inbox`.
