---
name: use-case-triage-sentry-nonprod
description: Use when listing and triaging unresolved NON-PROD error-monitoring issues. Runs the use-case-triage-sentry-nonprod workflow.
user-invocable: false
argument-hint: "[window in days (default 7), or stage names to keep]"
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

Asked to do this task itself (not loaded only for its rules): run `../../workflows/use-case-triage-sentry-nonprod.yml` (from this skill's folder) in `depends_on` order.

# Triage sentry nonprod

The rules live in the `error-triaging` skill: load it, pass it the argument this skill was given, and follow it; this job is its "Non-prod" section, plus what comes before the two job sections. The rules skill wins when a workflow step disagrees with it. This skill only runs the job.
