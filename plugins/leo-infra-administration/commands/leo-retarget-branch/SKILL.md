---
name: leo-retarget-branch
description: Use when a PR is CONFLICTING and must be rebased, or when a feature branch and its PR must move to another base — alias for the `leo-retarget-branch` skill; see that skill for full rules, steps and output.
disable-model-invocation: true
capabilities:
  inputs:
    - name: pr_number
      type: string
      required: false
      description: PR number or empty to infer from current branch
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

Alias for `leo-retarget-branch`.
