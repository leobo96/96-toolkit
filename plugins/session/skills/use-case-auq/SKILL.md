---
name: use-case-auq
description: Use when a person asks for the auq job from start to finish. Runs the use-case-auq workflow.
user-invocable: false
capabilities:
  inputs:
  outputs:
    - name: report
      type: string
      description: What was produced
  preconditions:
    - skill: question-asking
      reason: Holds the rules for every step
  effects:
    - asks_user: true
      writes_outside: false
  eval:
    pass_criteria:
      - Skill completes without error
    timeout: 60
---

Asked to do this task itself (not loaded only for its rules): run `../../workflows/use-case-auq.yml` (from this skill's folder) in `depends_on` order.

# Ask the person

The rules live in the `question-asking` skill: load it, pass it the argument this skill was given, and follow it. The rules skill wins when a workflow step disagrees with it. This skill only runs the job.
