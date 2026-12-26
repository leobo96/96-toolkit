---
name: use-case-decision-artifact
description: Use when the person's pending decisions are to be collected on, or read from, one artifact page. Runs the use-case-decision-artifact workflow.
user-invocable: false
capabilities:
  inputs:
  outputs:
    - name: report
      type: string
      description: What was produced
  preconditions:
    - skill: decision-page
      reason: Holds the rules for every step
  effects:
    - asks_user: true
      writes_outside: false
  eval:
    pass_criteria:
      - Skill completes without error
    timeout: 60
---

Asked to do this task itself (not loaded only for its rules): run `../../workflows/use-case-decision-artifact.yml` (from this skill's folder) in `depends_on` order. These rules govern its steps and win on a conflict; a step naming this skill, or an alias of it, means these rules, so do not load it again.

# Decision artifact

The rules live in the `decision-page` dependency: load it and follow it. This skill only runs the job.
