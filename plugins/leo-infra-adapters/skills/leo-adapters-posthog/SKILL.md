---
name: leo-adapters-posthog
description: Use when the repo's `Analytics` is PostHog and an analytics operation is needed: which `posthog` CLI command serves each port operation, helper scripts, and permissions.
allowed-tools: 'Bash(posthog insights list:*), Bash(posthog events query:*), Bash(posthog feature-flags list:*), Bash(posthog feature-flags view:*), Bash(posthog capture:*), Bash(posthog feature-flags set:*), Bash(posthog auth whoami:*)'
user-invocable: false
capabilities:
  inputs:
  outputs:
    - name: result
      type: string
      description: Result of the skill execution
  preconditions:
  effects:
    - writes_file: true
      paths:
        - <skill-specific>
      reason: Uses write/edit tools
    - asks_user: false
      writes_outside: false
  eval:
    pass_criteria:
      - Skill completes without error
      - Output matches expected format
    timeout: 60
---


# PostHog adapter

Binds the analytics port to PostHog's CLI (`posthog` npm package, run with `npx posthog` or installed globally). Authenticate with `posthog auth login` (personal API key). The CLI is the default; do not use PostHog's MCP tools. `posthog <cmd> --help` lists flags.

## Operations

| Port operation | Command | Kind |
|---|---|---|
| search-events | `posthog events query --project <ID> --filter '{"events":["..."],"date_from":"...","date_to":"..."}' --limit N` | read |
| list-insights | `posthog insights list --project <ID>` | read |
| get-insight | `posthog insights view <ID> --project <ID>` | read |
| list-feature-flags | `posthog feature-flags list --project <ID>` | read |
| get-feature-flag | `posthog feature-flags view <KEY> --project <ID>` | read |
| capture-event | `posthog capture --project <ID> --event NAME --properties '{"k":"v"}' --distinct-id ID` | write |
| set-feature-flag | `posthog feature-flags set <KEY> --project <ID> --enabled true|false --rollout PERCENT` | write |

## Scripts (`scripts/`)

- `event-shortname.sh <EVENT>`: normalize an event name to snake_case before capture.
- `flag-status.sh <KEY> --project <ID>`: print a flag's current enabled state and rollout percentage.

## Permissions

Reads are allowlisted in `allowed-tools`. `capture`, `feature-flags set` and any mutation are not allowlisted and always prompt. Properties JSON must be valid; escape quotes. Distinct ID should be a real user/session identifier, not a placeholder.

## Mechanics

Read `references/mechanics.md` before writing events or flags in PostHog.
