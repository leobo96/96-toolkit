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

Asked to do this task itself (not loaded only for its rules): run `../../workflows/use-case-create-tracker-issue.yml` (from this skill's folder) in `depends_on` order. These rules govern its steps and win on a conflict; a step naming this skill, or an alias of it, means these rules, so do not load it again.

# Create tracker issue

The rules live in the `issue-tracker-creating` skill: load it and follow it. This skill only runs the job.
