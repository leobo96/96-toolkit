---
name: pr-hygiene-gating
description: Use when running the pre-PR hygiene gate before opening or updating a PR, or linting a PR body (number or file path) - typecheck, lint and dead-code commands, git state, a reviewer pass and PR body checks; report only, fixes nothing.
argument-hint: "[PR number | path to body file, to lint the body only]"
disallowed-tools: Edit Write NotebookEdit
user-invocable: false
capabilities:
  inputs:
    - name: PR
      type: string
      required: false
      description: PR number | path to body file
    - name: to
      type: string
      required: false
      description: to lint the body only
  outputs:
    - name: report
      type: string
      description: Structured report with outcome, findings, and recommendations
  preconditions:
  effects:
    - asks_user: false
      writes_outside: false
  eval:
    pass_criteria:
      - Skill completes without error
      - Output matches expected format
    timeout: 60
---


# Pre-PR gate

Report-only: fix nothing. Work from the repo root of the current worktree (`pwd` first; use absolute paths).

Run each command bare, in the foreground, with a long timeout, one at a time — never through a pipe or a trailing `echo`. Read the Bash tool's own exit report.

## Steps

see `references/pre-pr-execution.md`.

Then dispatch one engineering reviewer (strong model, read-only); it applies the backend, copy and secrets checklists the diff needs. Add its verdict to the table. When the brief carries an independent review of this same diff, add that verdict instead of dispatching again.

Output a table: step | pass/fail | first failing line (`error TS…`, `Failed:`, `ELIFECYCLE`). If something could not run, say why and what stays unverified. End with the single first fix.

Stale or someone else's PR: read `references/stale-pr-triage.md` first.

Knowingly accepted shortcuts and the debt ledger: read `references/shortcut-debt.md`.

Replying to reviewer or bot comments: `references/review-bot-comments.md`.
