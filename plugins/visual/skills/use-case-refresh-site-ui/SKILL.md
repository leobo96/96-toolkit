---
name: use-case-refresh-site-ui
description: Use when refreshing the UI of the leobo96.github.io personal site per DESIGN.md tokens. Runs the use-case-refresh-site-ui workflow.
argument-hint: ''
allowed-tools: ''
user-invocable: false
capabilities:
  inputs:
  outputs:
    - name: result
      type: string
      description: Result of the skill execution
  preconditions:
    - skill: site-ui-refreshing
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

Asked to do this task itself (not loaded only for its rules): run `../../workflows/use-case-refresh-site-ui.yml` (from this skill's folder) in `depends_on` order.

# Refresh site ui

The rules live in the `site-ui-refreshing` skill: load it, pass it the argument this skill was given, and follow it. The rules skill wins when a workflow step disagrees with it. This skill only runs the job.
