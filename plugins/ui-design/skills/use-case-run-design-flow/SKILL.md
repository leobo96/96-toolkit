---
name: use-case-run-design-flow
description: "Use when the whole design flow is asked: references, a decision page and a prototype from the recorded choices. Runs the use-case-run-design-flow workflow."
user-invocable: false
capabilities:
  inputs:
  outputs:
    - name: report
      type: string
      description: What was done, what was verified and what was not
  preconditions:
    - skill: design-flow-agent-soul
      reason: Holds the rules for every step
  effects:
    - asks_user: true
      writes_outside: false
  eval:
    pass_criteria:
      - Skill completes without error
    timeout: 60
---

Asked to do this task itself (not loaded only for its rules): run `../../workflows/use-case-run-design-flow.yml` (from this skill's folder) in `depends_on` order.

# Run design flow

The rules live in the `design-flow-agent-soul` skill: load it, pass it the argument this skill was given, and follow it. The rules skill wins when a workflow step disagrees with it. This skill only runs the job.
