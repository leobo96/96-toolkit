---
name: use-case-link-satellite-app
description: "Use when the whole job of wiring a new satellite app to the main app in every stage is asked. Runs the use-case-link-satellite-app workflow."
user-invocable: false
capabilities:
  inputs:
  outputs:
    - name: report
      type: string
      description: What was done, what was verified and what was not
  preconditions:
    - skill: satellite-app-linking
      reason: Holds the rules for every step
  effects:
    - asks_user: true
      writes_outside: true
  eval:
    pass_criteria:
      - Skill completes without error
    timeout: 60
---

Asked to do this task itself (not loaded only for its rules): run `../../workflows/use-case-link-satellite-app.yml` (from this skill's folder) in `depends_on` order.

# Link satellite app

The rules live in the `satellite-app-linking` skill: load it, pass it the argument this skill was given, and follow it. The rules skill wins when a workflow step disagrees with it. This skill only runs the job.
