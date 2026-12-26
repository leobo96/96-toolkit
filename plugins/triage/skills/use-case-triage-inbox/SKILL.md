---
name: use-case-triage-inbox
description: Use when asked to triage CI, error monitoring, support inbox and Linear inbox together. Opens tracker umbrella issue with 3-line TL;DR plus one table per inbox, root-causes every item, specs rest as related issues, then stops. Never implements. Runs the use-case-triage-inbox workflow.
user-invocable: false
argument-hint: "[--since 7d]"
allowed-tools: ''
capabilities:
  inputs:
    - name: --since
      type: string
      required: false
      description: --since 7d
  outputs:
    - name: issue
      type: string
      description: Created or updated issue reference
  preconditions:
    - skill: inbox-triaging
      reason: Holds the rules for every step
  effects:
    - asks_user: true
      writes_outside: true
  eval:
    pass_criteria:
      - Skill completes without error
      - Output matches expected format
    timeout: 60
---

Asked to do this task itself (not loaded only for its rules): run `../../workflows/use-case-triage-inbox.yml` (from this skill's folder) in `depends_on` order.

# Triage inbox

The rules live in the `inbox-triaging` skill: load it, pass it the argument this skill was given, and follow it. The rules skill wins when a workflow step disagrees with it. This skill only runs the job.
