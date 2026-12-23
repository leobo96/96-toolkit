---
name: next-optimizing
description: Use when asked what is next, where things stand, or for a progress bar ("pb"), reporting open PRs, runs, worktrees and open items and ranking at most five next actions, or printing a 20-cell progress bar with percent and one next action. Report-only.
user-invocable: false
disallowed-tools: Edit Write NotebookEdit
capabilities:
  inputs:
  outputs:
    - name: report
      type: string
      description: Structured report with outcome, findings, and recommendations
  preconditions:
    - skill: repo-vocabulary
      reason: Requires repo-vocabulary dependency port
  effects:
    - asks_user: true
      writes_outside: false
  eval:
    pass_criteria:
      - Skill completes without error
      - Output matches expected format
    timeout: 60
---

Asked to do this task itself (not loaded only for its rules): run `../../workflows/use-case-whats-next.yml` (from this skill's folder) in `depends_on` order. These rules govern its steps and win on a conflict; a step naming this skill, or an alias of it, means these rules, so do not load it again.

# What is next

Report-only. Build the answer from the live state, never from memory alone. `<base>` is the repo's `Base branch` (the `repo-vocabulary` dependency).

## Read in this order

see `references/whats-next-execution.md`.


## Output
- A numbered list of at most 5 next actions, most important first.
- Each action is concrete, starts in under two minutes, and carries a time estimate.
- **Propose any action (merge, ready, back-port, review, clean up) only on PRs, branches and worktrees tied to this session**: opened here, named by the user, or touched in the conversation. Everything else is not an action: at most one line ("N other open PRs, not from this session") and no per-PR list.
- **No pending work in this session** (no open point, uncommitted or unpushed change, open PR, branch, worktree, running check or deferred item tied to it): say "Nothing to do" in one line, list no actions and call no `ask-user`. Other people's or other sessions' items are not pending work for this session; mention them in at most one line.
- Execute none of them while reporting.
- Unless there is nothing to do (above), end with `ask-user` asking which task to do next: the top 4 actions as options (the 5th stays in the list only), the recommended first action first and marked "(Recommended)", each description carrying its time estimate. Start the chosen task only after the answer. When the chosen task must wait (a pre-push hook, CI, a deploy, a long run), arm one Monitor or run it in the background, then start the next ranked action that touches no file the waiting task uses, and say so in one line; never idle in the wait.

## Also covers
- **Progress bar:** When asked for a progress bar or "pb": read `references/progress-showing.md`.