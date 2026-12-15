---
name: leo-curate-wiki
description: Use when asked to curate or refresh a repo's LLM wiki from its raw sources — alias for the `leo-curate-wiki` skill; see that skill for full rules, steps and output.
disable-model-invocation: true
capabilities:
  inputs:
  outputs:
    - name: result
      type: string
      description: Result of the skill execution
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

Alias for `leo-curate-wiki`.
