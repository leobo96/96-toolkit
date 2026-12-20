---
name: triage-pr-comments
  user-invocable: true
description: Use when running the `use-case-triage-pr-comments` skill by command. Alias for that skill — see it for full rules, steps and output.
argument-hint: "[repo (default: current)] [--since 14d]"
disable-model-invocation: true
capabilities:
  inputs:
    - name: repo
      type: string
      required: false
      description: repo (default: current)
    - name: --since
      type: string
      required: false
      description: --since 14d
  outputs:
    - name: result
      type: string
      description: Result of the skill execution
  preconditions:
    - skill: use-case-triage-pr-comments
      reason: References use-case-triage-pr-comments in skill body
  effects:
    - asks_user: false
      writes_outside: false
  eval:
    pass_criteria:
      - Skill completes without error
      - Output matches expected format
    timeout: 60

---

Alias for `use-case-triage-pr-comments`.