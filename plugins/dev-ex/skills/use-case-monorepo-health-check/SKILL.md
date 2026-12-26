---
name: use-case-monorepo-health-check
description: "Use when the whole job is asked: auditing monorepo health: typechecking, dependency resolution, lockfile conflicts, workspace exports and plugin cost. Runs the use-case-monorepo-health-check workflow."
user-invocable: false
capabilities:
  inputs:
  outputs:
    - name: report
      type: string
      description: What was done, what was verified and what was not
  preconditions:
    - skill: monorepo-health-checking
      reason: Holds the rules for every step
  effects:
    - asks_user: true
      writes_outside: false
  eval:
    pass_criteria:
      - Skill completes without error
    timeout: 60
---

Asked to do this task itself (not loaded only for its rules): run `../../workflows/use-case-monorepo-health-check.yml` (from this skill's folder) in `depends_on` order.

# Monorepo health check

The rules live in the `monorepo-health-checking` skill: load it, pass it the argument this skill was given, and follow it. The rules skill wins when a workflow step disagrees with it. This skill only runs the job.
