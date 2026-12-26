---
name: use-case-create-tracker-issue
description: Use when a person asks for the create tracker issue job from start to finish. Runs the use-case-create-tracker-issue workflow.
user-invocable: false
capabilities:
  inputs:
  outputs:
    - name: report
      type: string
      description: What was produced
  preconditions:
    - skill: issue-tracker-creating
      reason: Holds the rules for every step
  effects:
    - asks_user: true
      writes_outside: false
  eval:
    pass_criteria:
      - Skill completes without error
    timeout: 60
---

Asked to do this task itself (not loaded only for its rules): run `../../workflows/use-case-create-tracker-issue.yml` (from this skill's folder) in `depends_on` order.

# Create tracker issue

The rules live in the `issue-tracker-creating` skill: load it, pass it the argument this skill was given, and follow it. The rules skill wins when a workflow step disagrees with it. This skill only runs the job.
