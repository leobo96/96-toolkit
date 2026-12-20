---
name: triage-sentry-prod
  user-invocable: true
description: Use when triaging unresolved PROD error-monitoring issues. Alias for the `use-case-prod-error-triage` skill — see that skill for full rules, steps and output.
argument-hint: "[error-monitoring issue ids, or empty = the findings in this conversation]"
disable-model-invocation: true
capabilities:
  inputs:
    - name: error-monitoring
      type: string
      required: false
      description: error-monitoring issue ids
    - name: empty
      type: string
      required: false
      description: empty = the findings in this conversation
  outputs:
    - name: issue
      type: string
      description: Created or updated issue reference
  preconditions:
    - skill: use-case-prod-error-triage
      reason: References use-case-prod-error-triage in skill body
  effects:
    - asks_user: false
      writes_outside: false
  eval:
    pass_criteria:
      - Skill completes without error
      - Output matches expected format
    timeout: 60

---

Alias for `use-case-prod-error-triage`.
