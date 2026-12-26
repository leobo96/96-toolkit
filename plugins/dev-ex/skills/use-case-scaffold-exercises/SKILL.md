---
name: use-case-scaffold-exercises
description: "Use when the whole job is asked: creating or moving exercise directories with sections, problems, solutions and explainers that must pass linting. Runs the use-case-scaffold-exercises workflow."
user-invocable: false
capabilities:
  inputs:
  outputs:
    - name: report
      type: string
      description: What was done, what was verified and what was not
  preconditions:
    - skill: exercise-scaffolding
      reason: Holds the rules for every step
  effects:
    - asks_user: true
      writes_outside: false
  eval:
    pass_criteria:
      - Skill completes without error
    timeout: 60
---

Asked to do this task itself (not loaded only for its rules): run `../../workflows/use-case-scaffold-exercises.yml` (from this skill's folder) in `depends_on` order.

# Scaffold exercises

The rules live in the `exercise-scaffolding` skill: load it, pass it the argument this skill was given, and follow it. The rules skill wins when a workflow step disagrees with it. This skill only runs the job.
