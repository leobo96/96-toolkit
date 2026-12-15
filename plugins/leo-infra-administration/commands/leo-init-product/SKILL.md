---
name: leo-init-product
description: Use when initializing or updating a project's PRODUCT.md context layer — the `leo-init-product-context` skill in `leo-domain-product-research`; see that skill for full rules, steps and output.
argument-hint: <project path>
disable-model-invocation: true
allowed-tools: ''
capabilities:
  inputs:
    - name: <project
      type: string
      required: false
      description: <project path>
  outputs:
    - name: result
      type: string
      description: Result of the skill execution
  preconditions:
    - skill: leo-init-product-context
      reason: References leo-init-product-context in skill body
    - skill: leo-domain-product-research
      reason: References leo-domain-product-research in skill body
  effects:
    - asks_user: false
      writes_outside: false
  eval:
    pass_criteria:
      - Skill completes without error
      - Output matches expected format
    timeout: 60

---

Alias for `leo-init-product-context`.
