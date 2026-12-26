---
name: use-case-checks-preflight
description: Use when starting or shipping a ticket, opening a branch for a tracker issue, or before a hotfix, checking overlapping work on the base branch, stale local base, active cloud account, branch and worktree ownership and issue status. Report-only.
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
    - skill: repo-vocabulary
      reason: Requires repo-vocabulary dependency port
  effects:
    - asks_user: false
      writes_outside: false
  eval:
    pass_criteria:
      - Skill completes without error
      - Output matches expected format
    timeout: 60
---

Asked to do this task itself (not loaded only for its rules): run `../../workflows/use-case-checks-preflight.yml` (from this skill's folder) in `depends_on` order. These rules govern its steps and win on a conflict; a step naming this skill, or an alias of it, means these rules, so do not load it again.


# Preflight

Report-only: change nothing. Input: a ticket key, a keyword, or nothing (use the current branch name). Use absolute paths. `<base>` is the repo's `Base branch` (the `repo-vocabulary` dependency).

## Checks
1. **Overlap.** see `references/preflight-execution.md`. List every hit with its state; a merged or open hit means the work may already exist.
2. **Base freshness.** see `references/preflight-execution.md`. A stale local base misleads diffs. Branch work from `origin/<base>`, never the local branch.
3. **Cloud account.** see `references/preflight-execution.md`. Key unset: say it was skipped.
4. **Branch and worktree ownership.** see `references/preflight-execution.md`. Flag a branch checked out in another worktree (create a worktree instead of checking it out) and any dirty worktree.
5. **Tracker.** With a key given, read the issue's status and parent through the repo's `Tracker`; flag a shipped or human-only status such as one listed in `Human-only statuses`.

Output one table: check | ok / warn | evidence. End with the single first action.