---
name: leo-promote
description: Use when opening or updating a promotion draft PR between long-lived branches — alias for the `leo-promote` skill; see that skill for full rules, steps and output.
argument-hint: '[integration | merged]   (default: base to release)'
disable-model-invocation: true
allowed-tools: ''
capabilities:
  inputs:
    - name: integration
      type: string
      required: false
      description: integration | merged]   (default: base to release)
  outputs:
    - name: draft
      type: string
      description: Draft content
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

Alias for `leo-promote`.
