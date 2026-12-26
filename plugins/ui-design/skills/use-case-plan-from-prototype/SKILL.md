---
name: use-case-plan-from-prototype
description: "Use when a change to a screen, flow, navigation or information structure must be prototyped and picked before its plan is written. Runs the use-case-plan-from-prototype workflow."
user-invocable: false
capabilities:
  inputs:
  outputs:
    - name: report
      type: string
      description: What was done, what was verified and what was not
  preconditions:
    - skill: prototype-planning
      reason: Holds the rules for every step
  effects:
    - asks_user: true
      writes_outside: true
  eval:
    pass_criteria:
      - Skill completes without error
    timeout: 60
---

Asked to do this task itself (not loaded only for its rules): run `../../workflows/use-case-plan-from-prototype.yml` (from this skill's folder) in `depends_on` order.

# Plan from prototype

The rules live in the `prototype-planning` skill: load it, pass it the argument this skill was given, and follow it. The rules skill wins when a workflow step disagrees with it. This skill only runs the job.
