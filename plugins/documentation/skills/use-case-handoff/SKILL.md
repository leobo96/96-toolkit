---
name: use-case-handoff
description: Use when a person asks to hand their work over to a teammate. Runs the use-case-handoff workflow.
user-invocable: false
capabilities:
  inputs:
  outputs:
    - name: report
      type: string
      description: What was produced
  preconditions:
    - skill: handoff
      reason: Holds the rules for every step
  effects:
    - asks_user: true
      writes_outside: false
  eval:
    pass_criteria:
      - Skill completes without error
    timeout: 60
---

Asked to do this task itself (not loaded only for its rules): run `../../workflows/use-case-handoff.yml` (from this skill's folder) in `depends_on` order.

# Hand off work

The rules live in the `handoff` dependency: load it, pass it the argument this skill was given, and follow it. The rules skill wins when a workflow step disagrees with it. This skill only runs the job.
