---
name: triage-dependabot
  user-invocable: true
description: Use when asked to triage open Dependabot PRs, giving one verdict per PR — alias for the `use-case-triage-dependabot` skill; see that skill for full rules, steps and output.
argument-hint: "[PR numbers, or empty = every open Dependabot PR]"
disable-model-invocation: true
capabilities:
  inputs:
    - name: PR
      type: string
      required: false
      description: PR numbers
    - name: empty
      type: string
      required: false
      description: empty = every open Dependabot PR
  outputs:
    - name: result
      type: string
      description: Result of the skill execution
  preconditions:
    - skill: use-case-triage-dependabot
      reason: References use-case-triage-dependabot in skill body
  effects:
    - asks_user: false
      writes_outside: false
  eval:
    pass_criteria:
      - Skill completes without error
      - Output matches expected format
    timeout: 60

---

Alias for `use-case-triage-dependabot`.
