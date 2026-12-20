---
name: find-enforcement-opportunities
  user-invocable: true
description: Use when looking for skill rules that a Grit lint rule or a post-edit hook could enforce — alias for the `find-enforcement-opportunities` skill; see that skill for full rules, steps and output.
argument-hint: '[skill name | "all"]'
disable-model-invocation: true
disallowed-tools: Edit Write NotebookEdit
capabilities:
  inputs:
    - name: skill
      type: string
      required: false
      description: skill name | "all
  outputs:
    - name: result
      type: string
      description: Result of the skill execution
  preconditions:
    - skill: find-enforcement-opportunities
      reason: References find-enforcement-opportunities in skill body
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

Alias for `find-enforcement-opportunities`.
