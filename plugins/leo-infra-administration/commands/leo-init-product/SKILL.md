---
name: leo-init-product
description: Use when initializing or updating a project's PRODUCT.md context layer — the `leo-init-product-context` skill in `leo-domain-product-research`; see that skill for full rules, steps and output.
argument-hint: <project path>
disable-model-invocation: true
allowed-tools: ''
---
# Init PRODUCT.md

This command is an alias for the `leo-init-product-context` skill in `leo-domain-product-research`. All rules, guard rails, steps and output are defined there:

- `plugins/leo-domain-product-research/skills/leo-init-product-context/SKILL.md` — policy, guard rails, steps, output
- `plugins/leo-domain-product-research/skills/leo-init-product-context/references/` — init protocol and template

Invoke the `leo-init-product-context` skill directly rather than this alias when possible.
