---
name: use-case-triage-sentry-prod
description: Use when triaging unresolved PROD error-monitoring issues. Runs the use-case-triage-sentry-prod workflow.
user-invocable: false
argument-hint: "[error-monitoring issue ids, or empty = the findings in this conversation]"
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
    - skill: error-triaging
      reason: Holds the rules for every step
  effects:
    - asks_user: true
      writes_outside: false
  eval:
    pass_criteria:
      - Skill completes without error
      - Output matches expected format
    timeout: 60

---

Asked to do this task itself (not loaded only for its rules): run `../../workflows/use-case-triage-sentry-prod.yml` (from this skill's folder) in `depends_on` order.

# Triage sentry prod

The rules live in the `error-triaging` skill: load it, pass it the argument this skill was given, and follow it; this job is its "Prod" section, plus what comes before the two job sections. The rules skill wins when a workflow step disagrees with it. This skill only runs the job.
