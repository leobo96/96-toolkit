---
name: triage-sentry-nonprod
  user-invocable: true
description: Use when listing and triaging unresolved NON-PROD error-monitoring issues. Alias for the `use-case-nonprod-error-triage` skill — see that skill for full rules, steps and output.
argument-hint: "[window in days (default 7), or stage names to keep]"
disable-model-invocation: true
capabilities:
  inputs:
    - name: window
      type: string
      required: false
      description: window in days (default 7)
    - name: stage
      type: string
      required: false
      description: stage names to keep
  outputs:
    - name: issue
      type: string
      description: Created or updated issue reference
  preconditions:
    - skill: use-case-nonprod-error-triage
      reason: References use-case-nonprod-error-triage in skill body
  effects:
    - asks_user: false
      writes_outside: false
  eval:
    pass_criteria:
      - Skill completes without error
      - Output matches expected format
    timeout: 60

---

Alias for `use-case-nonprod-error-triage`.
