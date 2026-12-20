---
name: session-consolidation-decisions
description: Use when recalling decisions made during a consolidation session.
user-invocable: false
capabilities:
  inputs:
  outputs:
    - name: result
      type: string
      description: Consolidated decisions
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

# Session Consolidation Decisions

## Commands -> admin-tools plugin

All command skills moved to `plugins/admin-tools/skills/`. These are thin aliases that trigger corresponding workflows.

## Workflow naming convention

All workflows use `use-case-*` naming:
- `plugins/delivery/workflows/use-case-*.yml`
- `plugins/documentation/workflows/use-case-*.yml`
- `plugins/platform/workflows/use-case-*.yml`
- `plugins/product-research/workflows/use-case-*.yml`
- `plugins/triage/workflows/use-case-*.yml`

## Skill renaming to run-*

Skills previously named `use-case-*` were renamed to `run-*`:
- `run-add-content`, `run-bugfix`, `run-create-feature`, etc.

Workflows invoke these `run-*` skills.

## Kept small helpers where they are

- `brainstorm` - kept in `plugins/product-research/commands/` (planning tool)
- `whats-next` - kept in `plugins/session/commands/` (status reporter)

## Skills deleted (covered by workflows)

19 `run-*` skills deleted since they have matching `use-case-*` workflows.

## Empty plugin deleted

- `plugins/release/` (old commands are now in admin-tools)