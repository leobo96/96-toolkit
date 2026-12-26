---
name: use-case-declutter-cleanup
description: "Use when the whole job is asked: judging what in a repo and its setup can go: landed branches and worktrees, dead code, stale comments, setup files. Runs the use-case-declutter-cleanup workflow."
user-invocable: false
capabilities:
  inputs:
  outputs:
    - name: report
      type: string
      description: What was done, what was verified and what was not
  preconditions:
    - skill: repo-decluttering
      reason: Holds the rules for every step
  effects:
    - asks_user: true
      writes_outside: true
  eval:
    pass_criteria:
      - Skill completes without error
    timeout: 60
---

Asked to do this task itself (not loaded only for its rules): run `../../workflows/use-case-declutter-cleanup.yml` (from this skill's folder) in `depends_on` order.

# Declutter cleanup

The rules live in the `repo-decluttering` skill: load it, pass it the argument this skill was given, and follow it. The rules skill wins when a workflow step disagrees with it. This skill only runs the job.
