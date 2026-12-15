---
name: leo-add-skills-to-organization
description: Use when new knowledge enters the organization — placing skills in their owning plugin and agents, folding a rule corpus, or extracting from an external package — alias for the `leo-domain-dev-ex-add-skills-to-organization` skill; see that skill for full rules, steps and output.
argument-hint: <skill path | folder of skills | corpus folder | external package>
disable-model-invocation: true
capabilities:
  inputs:
    - name: <skill
      type: string
      required: false
      description: <skill path | folder of skills | corpus folder | external package>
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

Alias for `leo-domain-dev-ex-add-skills-to-organization`.
