---
name: use-case-add-rule
description: Use when adding one rule bullet to a skill, or turning PR review comments into rules — alias for the add-one-rule mode of the `skills-organization-adding` skill; see that skill for full rules, steps and output.
user-invocable: false
argument-hint: <the rule, in one sentence>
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
    - skill: skills-organization-adding
      reason: References skills-organization-adding in skill body
  effects:
    - asks_user: false
      writes_outside: false
  eval:
    pass_criteria:
      - Skill completes without error
      - Output matches expected format
    timeout: 60

---

Run `../../workflows/use-case-add-rule.yml` (from this skill's folder) in `depends_on` order. A step means the rules below.

Use the `skills-organization-adding` skill in its add-one-rule mode, with the argument given to this command: one rule bullet in the owning skill, or the review comments of a PR turned into rules.
