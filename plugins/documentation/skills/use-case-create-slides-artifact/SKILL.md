---
name: use-case-create-slides-artifact
description: Use when a person asks for a slide deck artifact from start to finish. Runs the use-case-create-slides-artifact workflow.
user-invocable: false
capabilities:
  inputs:
  outputs:
    - name: report
      type: string
      description: What was produced
  preconditions:
    - skill: slide-deck
      reason: Holds the rules for every step
  effects:
    - asks_user: true
      writes_outside: false
  eval:
    pass_criteria:
      - Skill completes without error
    timeout: 60
---

Asked to do this task itself (not loaded only for its rules): run `../../workflows/use-case-create-slides-artifact.yml` (from this skill's folder) in `depends_on` order.

# Create a slides artifact

The rules live in the `slide-deck` dependency: load it, pass it the argument this skill was given, and follow it. The rules skill wins when a workflow step disagrees with it. This skill only runs the job.
