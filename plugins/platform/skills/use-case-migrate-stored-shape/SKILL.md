---
name: use-case-migrate-stored-shape
description: "Use when the whole job of changing a persisted row or DAO shape is asked, from the first PR to close-out. Runs the use-case-migrate-stored-shape workflow."
user-invocable: false
capabilities:
  inputs:
  outputs:
    - name: report
      type: string
      description: What was done, what was verified and what was not
  preconditions:
    - skill: migration-schema-persisting
      reason: Holds the rules for every step
  effects:
    - asks_user: true
      writes_outside: true
  eval:
    pass_criteria:
      - Skill completes without error
    timeout: 60
---

Asked to do this task itself (not loaded only for its rules): run `../../workflows/use-case-migrate-stored-shape.yml` (from this skill's folder) in `depends_on` order.

# Migrate stored shape

The rules live in the `migration-schema-persisting` skill: load it, pass it the argument this skill was given, and follow it. The rules skill wins when a workflow step disagrees with it. This skill only runs the job.
