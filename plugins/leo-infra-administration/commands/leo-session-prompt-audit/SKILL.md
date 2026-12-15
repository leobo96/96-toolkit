---
name: leo-session-prompt-audit
description: Use when auditing session prompts — alias for the `leo-domain-dev-ex-session-prompt-audit` skill; see that skill for full rules, steps and output.
disable-model-invocation: true
capabilities:
  inputs:
  outputs:
    - name: result
      type: string
      description: Result of the skill execution
  preconditions:
    - skill: leo-domain-dev-ex-session-prompt-audit
      reason: References leo-domain-dev-ex-session-prompt-audit in skill body
  effects:
    - asks_user: false
      writes_outside: false
  eval:
    pass_criteria:
      - Skill completes without error
      - Output matches expected format
    timeout: 60

---

Alias for `leo-domain-dev-ex-session-prompt-audit`.
