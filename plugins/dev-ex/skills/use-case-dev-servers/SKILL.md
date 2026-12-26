---
name: use-case-dev-servers
description: "Use when the whole job is asked: starting dev servers or Storybook for a worktree: env files, preflight checks, ports and readiness. Runs the use-case-dev-servers workflow."
user-invocable: false
capabilities:
  inputs:
  outputs:
    - name: report
      type: string
      description: What was done, what was verified and what was not
  preconditions:
    - skill: dev-server-starting
      reason: Holds the rules for every step
  effects:
    - asks_user: true
      writes_outside: false
  eval:
    pass_criteria:
      - Skill completes without error
    timeout: 60
---

Asked to do this task itself (not loaded only for its rules): run `../../workflows/use-case-dev-servers.yml` (from this skill's folder) in `depends_on` order.

# Dev servers

The rules live in the `dev-server-starting` skill: load it, pass it the argument this skill was given, and follow it. The rules skill wins when a workflow step disagrees with it. This skill only runs the job.
