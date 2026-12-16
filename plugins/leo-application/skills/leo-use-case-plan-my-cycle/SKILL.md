---
name: leo-use-case-plan-my-cycle
description: Use when asked to list the issues assigned to me in the current cycle (Todo and In Progress, every team) and propose a plan to complete them. Plans test and CI work first. Produces a ranked plan and stops for approval. Never implements.
argument-hint: "[--team KEY] [--cycle active|next]"
allowed-tools: ''
user-invocable: false
capabilities:
  inputs:
    - name: --team
      type: string
      required: false
      description: Limit to one team key; default every team with cycles
    - name: --cycle
      type: string
      required: false
      description: active (default) or next
  outputs:
    - name: plan
      type: string
      description: Ranked plan for the cycle, presented for approval
  preconditions:
    - skill: tracker
      reason: Requires tracker dependency port (the `linear` CLI)
  effects:
    - asks_user: true
      writes_outside: false
  eval:
    pass_criteria:
      - Lists every Todo and In Progress issue of the cycle across all teams
      - Ends on a plan awaiting approval, with no file edited and no tracker write
    timeout: 120
---

# Plan my cycle

Lists the open issues assigned to me in the current cycle and proposes a plan to complete them. The goal is the **plan**. Implementation starts only in a second moment, after the user approves it.

## 1. Fetch (read-only)

Run `scripts/cycle_issues.py` (next to this file). It uses the `linear` CLI, finds every team with cycles enabled (a cycle belongs to a team, so one team's query misses the others), and returns Todo and In Progress issues assigned to me in the active cycle, In Progress first, then by priority.

- `--json` for structured rows, `--team KEY` to narrow, `--cycle next` for the next cycle.
- State the count per team and per state. A team that failed is "not collected: <why>", never a silent gap.
- Never answer from a single team's list: the first run of this use case showed 6 issues in `DEV` and 48 more in other teams.

## 2. Read the open issues

Read each issue (`linear issue view <KEY>`, plus comments when the description points to them). Parallel read-only subagents only when there are more than about 10. Note per issue: what is done, what is left, the blocker, whether it needs a decision from someone else or a calendar date, and whether it overlaps another issue.

## 3. Group and size

Classify every issue first: **test and CI** (red or flaky specs, quarantines, missing coverage, test-suite quality, CI checks, lint and enforcement rules) or **other** (bugs, Sentry follow-ups, product, UI). Test and CI work is planned first, ahead of everything else, whatever its priority label.

Inside each class, group issues sharing one root cause or one file area (for example the flaky-test group, or two issues on the same Sentry group), so one change closes several. Size each group S, M or L and mark: needs a decision (named owner), waits on a date, blocked, large enough for the next cycle.

## 4. Propose the plan

Fit the work to the days left in the cycle (`linear cycle list --team <KEY>` gives the end date). The plan names, in order:

1. what to do now, with the order and why. **Order: test and CI work first** (suites red now, then flaky specs to reproduce and fix, then suite quality and CI enforcement), then bugs and Sentry follow-ups, then product and UI. Within a class: urgent and revenue or user impact first, then the cheapest closures. Bugs and product get only a small slot, the cheap parts, until the test and CI work is planned;
2. what moves to the next cycle, with the reason;
3. what is blocked or needs a decision, and who decides;
4. for each item: the next concrete step, its test layer, and the PR shape (test-only draft, fix, data step);
5. risks and anything unverified.

Plan only describes worktrees, branches and PRs. It opens none.

## 5. Stop for approval

**Read-only.** No file edit, no branch, no worktree, no PR, no tracker write (no status or cycle change), no comment. Present the plan, then ask the user (ask-user, recommended option first) to approve it, change the scope or reorder it. Implementation starts only from the user's approval of the plan, one item at a time under the repo's own rules.

## Chat output

Result first: 📋 how many issues across how many teams (Todo vs In Progress, and how many are test and CI), 🔥 what to do now (test and CI first), ➡️ what moves to the next cycle, ⛔ blocked or needing a decision, ⚠️ unverified, then one approval question.
