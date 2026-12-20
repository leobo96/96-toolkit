---
name: adopt-skills-library
  user-invocable: true
description: Use when adopting capabilities from an external skills library into a target repo — alias for the adopt-skills-library skill; see that skill for full rules, steps and output
argument-hint: <external library repo URL> <target repo path>
disable-model-invocation: true
capabilities:
  inputs:
    - name: external_repo
      type: string
      required: true
      description: GitHub repo URL of the external skills library
    - name: target_repo
      type: string
      required: true
      description: Path to the target repo being adopted into
  outputs:
    - name: result
      type: string
      description: Result of the skill execution
  preconditions:
    - skill: adopt-skills-library
      reason: References adopt-skills-library in skill body
  effects:
    - asks_user: false
      writes_outside: false
  eval:
    pass_criteria:
      - Skill completes without error
      - Output matches expected format
    timeout: 60
---

Alias for `adopt-skills-library`.
