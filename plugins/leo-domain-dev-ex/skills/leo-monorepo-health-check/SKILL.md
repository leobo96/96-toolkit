---
name: leo-monorepo-health-check
description: Use when auditing monorepo health — typechecking, dependency resolution, lockfile conflicts, workspace exports, Biome/Grit plugin cost.
allowed-tools: ''
user-invocable: false
capabilities:
  inputs:
  outputs:
    - name: result
      type: string
      description: Result of the skill execution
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


# Monorepo and dependencies

## Typechecking

see `references/monorepo-execution.md`.

## Dependencies

see `references/monorepo-execution.md`.

## Faster tsc

See the typed language rules (per-symbol exports, flattened sub-barrels, measure 10 cold runs).

## Biome and Grit plugins

see `references/monorepo-execution.md`.


A single weighted score with trend: `references/composite-score.md`.
