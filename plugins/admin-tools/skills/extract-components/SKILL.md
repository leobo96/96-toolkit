---
name: extract-components
  user-invocable: true
description: Use when extracting reusable components or ui-designer tokens from an app codebase — alias for the `extract-components` skill; see that skill for full rules, steps and output.
disable-model-invocation: true
capabilities:
  inputs:
  outputs:
    - name: result
      type: string
      description: Result of the skill execution
  preconditions:
    - skill: extract-components
      reason: References extract-components in skill body
  effects:
    - asks_user: false
      writes_outside: false
  eval:
    pass_criteria:
      - Skill completes without error
      - Output matches expected format
    timeout: 60

---

Alias for `extract-components`.
