---
name: use-case-add-skills
description: Use when a person asks for the add skills job from start to finish. Runs the use-case-add-skills workflow.
user-invocable: false
capabilities:
  inputs:
  outputs:
    - name: report
      type: string
      description: What was produced
  preconditions:
    - skill: skills-organization-adding
      reason: Holds the rules for every step
  effects:
    - asks_user: true
      writes_outside: false
  eval:
    pass_criteria:
      - Skill completes without error
    timeout: 60
---

Asked to do this task itself (not loaded only for its rules): run `../../workflows/use-case-add-skills.yml` (from this skill's folder) in `depends_on` order.

# Add skills

The rules live in the `skills-organization-adding` skill: load it, pass it the argument this skill was given, and follow it. The rules skill wins when a workflow step disagrees with it. This skill only runs the job.
