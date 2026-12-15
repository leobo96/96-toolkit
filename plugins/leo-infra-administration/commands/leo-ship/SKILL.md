---
name: leo-ship
description: Use when asked to ship or merge and clean up a PR — alias for the `leo-ship` skill; see that skill for full rules, steps and output.
argument-hint: "[PR number, or empty = infer from current branch]"
disable-model-invocation: true
allowed-tools: ''
capabilities:
  inputs:
    - name: PR
      type: string
      required: false
      description: PR number
    - name: empty
      type: string
      required: false
      description: empty = infer from current branch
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

Alias for `leo-ship`.
