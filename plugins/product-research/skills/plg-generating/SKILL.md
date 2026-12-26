---
name: plg-generating
description: Use when planning or reviewing product-led growth for a feature - design a PLG strategy from an issue, or audit an implementation against PLG principles.
user-invocable: false
capabilities:
  inputs:
  outputs:
    - name: issue
      type: string
      description: Created or updated issue reference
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


# Product-led growth

Two modes: **plan** (design the PLG strategy for an issue or feature) and **review** (audit an implementation against PLG principles). Follow `references/plg-generating.md`, then read only what it points to:

- Glossary: `references/plg-glossary.md`
- Eureka moments: `references/plg-eureka.md`
- Moats: `references/plg-moats.md`
- Engagement scoring: `references/plg-engagement-scoring.md`
- Churn prevention: `references/plg-churn-prevention.md`
