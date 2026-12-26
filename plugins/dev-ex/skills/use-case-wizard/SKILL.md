---
name: use-case-wizard
description: "Use when the whole job is asked: writing an interactive bash script that walks a human through steps only they can perform, capturing each value. Runs the use-case-wizard workflow."
user-invocable: false
capabilities:
  inputs:
  outputs:
    - name: report
      type: string
      description: What was done, what was verified and what was not
  preconditions:
    - skill: wizard-script-writing
      reason: Holds the rules for every step
  effects:
    - asks_user: true
      writes_outside: false
  eval:
    pass_criteria:
      - Skill completes without error
    timeout: 60
---

Asked to do this task itself (not loaded only for its rules): run `../../workflows/use-case-wizard.yml` (from this skill's folder) in `depends_on` order.

# Wizard

The rules live in the `wizard-script-writing` skill: load it, pass it the argument this skill was given, and follow it. The rules skill wins when a workflow step disagrees with it. This skill only runs the job.
