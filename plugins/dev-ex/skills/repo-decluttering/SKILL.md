---
name: repo-decluttering
description: "Use when judging what in a repo and its setup can go: landed branches and worktrees, dead code, stale comments, setup files."
allowed-tools: ''
user-invocable: false
capabilities:
  inputs:
  outputs:
    - name: draft
      type: string
      description: Draft content
  preconditions:
  effects:
    - writes_file: true
      paths:
        - <skill-specific>
      reason: Skill description indicates writing or creating content
    - asks_user: true
      writes_outside: true
  eval:
    pass_criteria:
      - Skill completes without error
      - Output matches expected format
    timeout: 60
---


# Declutter

Asked to do the whole job (not loaded only for its rules): run `../../workflows/use-case-declutter-cleanup.yml` (from this skill's folder) in `depends_on` order; a step naming this skill means these rules.

## 0. Scope first

The request rarely names a target ("go wild" still doesn't). Before any investigation, ask via ask-user (multiSelect) which areas, each with a time/cost estimate. Skip the rest.

| Area | Cost | Output |
|---|---|---|
| Branches + worktrees | ~10 min | deletions (landed only) |
| Dead code + deps | 1–3 h | draft PR |
| Stale comments | 1–2 h | same or 2nd draft PR |
| Claude setup + memory | ~30 min | proposals → approval → apply |

## Dry-run before any deletion

Before deleting a branch, worktree or file, or writing a backup, list every item with its proof (landed, backup target) and delete nothing. Show the list, then ask once via ask-user to apply it. Delete only what was shown and approved; For branches and worktrees that list covers landed items only, plus the processes (PID and path) running in their worktrees, which are killed only when approved with it. An unlanded branch is never on it: it goes only when the developer names it, after a backup (`references/delete-and-backup.md`).

## 1. Branches

see `references/declutter-execution.md`.

## 2. Scout in parallel (read-only)

see `references/declutter-execution.md`.

## 3. Edit in batches — one commit each, the repo's Typecheck command (forced past the cache, scope per `Typecheck policy`) green before each

see `references/declutter-execution.md`.

Open one draft PR with deliberately-skipped items listed; the person lands it with `use-case-ship`.

## 4. Setup + memory — propose, then apply on approval

see `references/declutter-execution.md`.

## Traps

see `references/declutter-execution.md`.

## Report

TL;DR table, one row per picked area (before → after; branches/setup rows show counts, not PRs), then: PR links, what was deliberately left, open questions, one `Next:`.

## Also covers

- **Prune landed branches and worktrees:** When auditing local branches and worktrees for cleanup: read `references/prune-landed-branches.md`.
- **Classify branches (the proof ladder):** When judging whether a branch landed: read `references/classify.md`.
- **Delete and back up:** When deleting the landed set, or backing up unlanded work that goes anyway: read `references/delete-and-backup.md`.
- **Report:** When writing the cleanup report, the only allowed format: read `references/report.md`.
