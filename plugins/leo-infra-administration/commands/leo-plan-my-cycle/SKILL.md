---
name: leo-plan-my-cycle
description: Use when running the `leo-use-case-plan-my-cycle` skill by command. Alias for that skill — see it for full rules, steps and output.
argument-hint: "[--team KEY] [--cycle active|next] [--publish]"
disable-model-invocation: true
capabilities:
  inputs:
    - name: --team
      type: string
      required: false
      description: Limit to one team key
  outputs:
    - name: result
      type: string
      description: Result of the skill execution
  preconditions:
    - skill: leo-use-case-plan-my-cycle
      reason: References leo-use-case-plan-my-cycle in skill body
  effects:
    - asks_user: true
      writes_outside: false
  eval:
    pass_criteria:
      - Skill completes without error
      - Output matches expected format
    timeout: 60

---

Alias for `leo-use-case-plan-my-cycle`.
