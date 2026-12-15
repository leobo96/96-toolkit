---
name: leo-backport
description: Use when the base branch must be merged back into the integration branch — alias for the `leo-backport` skill; see that skill for full rules, steps and output.
disable-model-invocation: true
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
  effects:
    - asks_user: false
      writes_outside: false
  eval:
    pass_criteria:
      - Skill completes without error
      - Output matches expected format
    timeout: 60

---

Alias for `leo-backport`.
