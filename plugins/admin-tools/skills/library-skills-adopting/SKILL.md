---
name: library-skills-adopting
  user-invocable: true
description: Use when adopting capabilities from an external skills library into a target repo — alias for the library-skills-adopting skill; see that skill for full rules, steps and output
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
    - skill: library-skills-adopting
      reason: References library-skills-adopting in skill body
  effects:
    - asks_user: false
      writes_outside: false
  eval:
    pass_criteria:
      - Skill completes without error
      - Output matches expected format
    timeout: 60
---

Alias for `library-skills-adopting`.
