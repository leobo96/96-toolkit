---
name: init-product
description: Use when initializing or updating a project's PRODUCT.md context layer — the `use-case-init-product-context` skill in `product-research`; see that skill for full rules, steps and output.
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
    - skill: use-case-init-product-context
      reason: References use-case-init-product-context in skill body
  effects:
    - asks_user: false
      writes_outside: false
  eval:
    pass_criteria:
      - Skill completes without error
      - Output matches expected format
    timeout: 60

---

Alias for `use-case-init-product-context`.
