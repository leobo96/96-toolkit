---
name: leo-use-case-prod-error-resolution
description: Use when findings from a prod error triage, audit or review need fixing (one umbrella PR with one sub-PR per fix, planning first and building only after the user says yes) or when error-monitoring issues must be resolved after a fix merged. Investigation is `leo-use-case-prod-error-triage`.
argument-hint: "[error-monitoring issue ids, or empty = the findings in this conversation]"
allowed-tools: ''
user-invocable: false
capabilities:
  inputs:
    - name: error-monitoring
      type: string
      required: false
      description: error-monitoring issue ids
    - name: empty
      type: string
      required: false
      description: empty = the findings in this conversation
  outputs:
    - name: issue
      type: string
      description: Created or updated issue reference
  preconditions:
    - skill: leo-use-case-prod-error-triage
      reason: References leo-use-case-prod-error-triage in skill body
  effects:
    - asks_user: true
      writes_outside: false
  eval:
    pass_criteria:
      - Skill completes without error
      - Output matches expected format
    timeout: 60
---


# Resolve prod error-monitoring findings (plan, umbrella PR, resolve)

Input = `$ARGUMENTS` if given, else the findings already in this conversation (a `leo-use-case-prod-error-triage` output, an audit, a review). None: run `leo-use-case-prod-error-triage` first. **Read-only until the user approves the plan**: no branch, worktree, PR or code.

Umbrella rule: multi-PR work that deploys independently gets one umbrella PR into the Base branch plus sub-PRs. "Ship" on a sub-PR = squash it into the umbrella, with no back-port (when the repo's vocabulary sets an Integration branch). PRs that must deploy in order get `HOLD` and target the Base branch directly.

Enforced at planning: the plan always names ONE umbrella PR and one sub-PR per fix (two or more fixes), listing every fix of the triage, including the ones waiting on a decision (marked held, with the decision it waits on). The agent budget (one coder or none) changes who writes the sub-PRs, never the PR shape: never plan, or build, several fixes as one flat PR on one branch. The plan's ask-user shows the umbrella and its sub-PR rows before any worktree exists. A single fix is a normal PR.

## Steps
1. Plan: per fix, the cause with its evidence, the change, the test (red first, or a stated reason it has none) and the risk; the umbrella and sub-PR rows; the held items.
2. Ask-user for the go, with the agent budget question when the plan is tier M or L.
3. After the go, build and review: `references/execute-umbrella.md`.
4. Stop with the umbrella ready and its checks green; merging, the back-port and the tracker updates wait for an explicit ship.
5. After the merge, resolve the issues in the error monitor: `references/resolve-in-monitor.md`.

## Rules
- **Resolve everything the work tackled, in the next release, as soon as the fix is merged** (`references/resolve-in-monitor.md`). A partial or unproven fix is still resolved: a new event reopens it as a regression, which is the signal.
- No customer data in plan files, PR bodies or monitor comments.
- Never resolve an issue the work did not tackle, and never one the user decided to keep open as a signal.

## Output
The plan path and the umbrella and sub-PR rows, then the ask-user. After the merge: the issues resolved, with their IDs, and the ones left open with the reason.
