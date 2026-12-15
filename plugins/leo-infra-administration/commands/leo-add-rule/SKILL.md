---
name: leo-add-rule
description: Use when adding one rule bullet to a skill, or turning PR review comments into rules — alias for the add-one-rule mode of the `leo-domain-dev-ex-add-skills-to-organization` skill; see that skill for full rules, steps and output.
argument-hint: <the rule, in one sentence>
disable-model-invocation: true
capabilities:
  inputs:
    - name: <the
      type: string
      required: false
      description: <the rule
    - name: in
      type: string
      required: false
      description: in one sentence>
  outputs:
    - name: result
      type: string
      description: Result of the skill execution
  preconditions:
    - skill: leo-domain-dev-ex-add-skills-to-organization
      reason: References leo-domain-dev-ex-add-skills-to-organization in skill body
  effects:
    - asks_user: false
      writes_outside: false
  eval:
    pass_criteria:
      - Skill completes without error
      - Output matches expected format
    timeout: 60

---
