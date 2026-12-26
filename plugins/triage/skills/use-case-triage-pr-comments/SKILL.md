---
name: use-case-triage-pr-comments
description: Use when asked to triage the comments on your own PRs and tracker issues. Runs the use-case-triage-pr-comments workflow.
user-invocable: false
argument-hint: "[repo (default: current)] [--since 14d]"
capabilities:
  inputs:
    - name: repo
      type: string
      required: false
      description: "repo (default: current)"
    - name: --since
      type: string
      required: false
      description: --since 14d
  outputs:
    - name: result
      type: string
      description: Result of the skill execution
  preconditions:
    - skill: pr-comment-triaging
      reason: Holds the rules for every step
  effects:
    - asks_user: true
      writes_outside: true
  eval:
    pass_criteria:
      - Skill completes without error
      - Output matches expected format
    timeout: 60

---

Asked to do this task itself (not loaded only for its rules): run `../../workflows/use-case-triage-pr-comments.yml` (from this skill's folder) in `depends_on` order.

# Triage pr comments

The rules live in the `pr-comment-triaging` skill: load it, pass it the argument this skill was given, and follow it. The rules skill wins when a workflow step disagrees with it. This skill only runs the job.
