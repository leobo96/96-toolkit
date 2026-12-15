---
name: leo-product-eng-ddd-cqrs-backend
description: Use when writing or reviewing backend TypeScript organised as DDD/CQRS modules with constructor DI - module folders, public index, aggregates, entities, serializers, repositories, command and query handlers, engines, module interfaces, read-schema naming.
user-invocable: false
capabilities:
  inputs:
  outputs:
    - name: result
      type: string
      description: Result of the skill execution
  preconditions:
    - skill: leo-product-eng-zod-schema-rules
      reason: References leo-product-eng-zod-schema-rules in skill body
    - skill: leo-product-eng-typescript-rules
      reason: References leo-product-eng-typescript-rules in skill body
    - skill: leo-product-eng-serverless-backend
      reason: References leo-product-eng-serverless-backend in skill body
  effects:
    - asks_user: false
      writes_outside: false
  eval:
    pass_criteria:
      - Skill completes without error
      - Output matches expected format
    timeout: 60
---

The full conventions live in `references/overview.md` and the topic-specific files under `references/`.
