---
name: leo-hotfix
description: Use when a fix must reach production without waiting for the next integration-to-base promotion — alias for the `leo-hotfix` skill; see that skill for full rules, steps and output.
allowed-tools: ''
disable-model-invocation: true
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

Alias for `leo-hotfix`.
