---
name: extract-components
description: Use when extracting reusable components or ui-designer tokens from an app codebase — alias for the `product-eng-extract-components` skill; see that skill for full rules, steps and output.
disable-model-invocation: true
capabilities:
  inputs:
  outputs:
    - name: result
      type: string
      description: Result of the skill execution
  preconditions:
    - skill: product-eng-extract-components
      reason: References product-eng-extract-components in skill body
  effects:
    - asks_user: false
      writes_outside: false
  eval:
    pass_criteria:
      - Skill completes without error
      - Output matches expected format
    timeout: 60

---

Alias for `product-eng-extract-components`.
