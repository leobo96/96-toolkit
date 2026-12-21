---
name: init-product
description: Use when initializing or updating a project's PRODUCT.md context layer — the `init-product-context` skill in `product-research`; see that skill for full rules, steps and output.
user-invocable: false
user-invocable: false
argument-hint: <project path>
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
    - skill: init-product-context
      reason: References init-product-context in skill body
    - skill: product-research
      reason: References product-research in skill body
  effects:
    - asks_user: false
      writes_outside: false
  eval:
    pass_criteria:
      - Skill completes without error
      - Output matches expected format
    timeout: 60

---

Alias for `init-product-context`.
