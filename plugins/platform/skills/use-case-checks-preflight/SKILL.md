---
name: use-case-checks-preflight
description: Use when starting or shipping a ticket, opening a branch for a tracker issue, or before a hotfix, checking overlapping work on the base branch, stale local base, active cloud account, branch and worktree ownership and issue status. Report-only. Runs the use-case-checks-preflight workflow.
disallowed-tools: Edit Write NotebookEdit
user-invocable: false
capabilities:
  inputs:
    - name: base_branch
      type: string
      required: true
      description: The base branch name
  outputs:
    - name: report
      type: string
      description: Structured report with outcome, findings, and recommendations
    - name: issue
      type: string
      description: Created or updated issue reference
  preconditions:
    - skill: preflight-checking
      reason: Holds the rules for every step
  effects:
    - asks_user: false
      writes_outside: false
  eval:
    pass_criteria:
      - Skill completes without error
      - Output matches expected format
    timeout: 60
---

Asked to do this task itself (not loaded only for its rules): run `../../workflows/use-case-checks-preflight.yml` (from this skill's folder) in `depends_on` order.

# Checks preflight

The rules live in the `preflight-checking` skill: load it, pass it the argument this skill was given, and follow it. The rules skill wins when a workflow step disagrees with it. This skill only runs the job.
