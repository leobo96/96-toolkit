---
name: issue-tracker-creating
  user-invocable: true
description: Use when authoring a tracker issue in two parts (engineer view, then agent context) — the `issue-tracker-creating` skill in `product-research`; see that skill for full rules, steps and output.
disable-model-invocation: true
capabilities:
  inputs:
  outputs:
    - name: issue
      type: string
      description: Created or updated issue reference
  preconditions:
  effects:
    - writes_file: true
      paths:
        - <skill-specific>
      reason: Skill description indicates writing or creating content
    - asks_user: false
      writes_outside: false
  eval:
    pass_criteria:
      - Skill completes without error
      - Output matches expected format
    timeout: 60

---

Alias for `issue-tracker-creating`.