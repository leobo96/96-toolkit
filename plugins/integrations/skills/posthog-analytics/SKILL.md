---
name: posthog-analytics
description: "Use when the repo's `Analytics` is PostHog and an analytics operation is needed: which `hog` CLI command serves each port operation, and the permissions."
allowed-tools: 'Bash(hog query run:*), Bash(hog query check:*), Bash(hog auth status:*), Bash(hog api call insights-list:*), Bash(hog api call insight-get:*), Bash(hog api call feature-flag-get-all:*), Bash(hog api call feature-flag-get-definition-by-key:*), Bash(hog api search:*), Bash(hog api info:*), Bash(hog api schema:*)'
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

Binds the analytics port to PostHog's official CLI `hog` (npm `hog`, run with `npx -y hog` or installed with `npm install -g hog`). The old `posthog` package is unpublished and `@posthog/cli` (`posthog-cli`) is deprecated; on a machine that has it run `hog auth migrate`. Sign in once with `hog auth login` (browser) or set `HOG_PERSONAL_API_KEY`, `HOG_PROJECT_ID` and `HOG_HOST`; `hog auth status` shows whether it is logged in and what the key can do. Output is JSON when piped. The CLI is the default; do not use PostHog's MCP tools. `hog <cmd> --help` lists flags; `hog api search <word>` finds an API tool and `hog api schema <tool>` prints its input.

## Operations

| Port operation | Command | Kind |
|---|---|---|
| search-events | `hog query run "SELECT event, timestamp, distinct_id FROM events WHERE event IN ('...') AND timestamp > now() - INTERVAL 7 DAY LIMIT N"` (HogQL; `hog query check` first for a new query) | read |
| list-insights | `hog api call insights-list '{"search":"...","limit":N}'` | read |
| get-insight | `hog api call insight-get '{"id":<ID>}'` | read |
| list-feature-flags | `hog api call feature-flag-get-all '{"search":"...","active":true}'` | read |
| get-feature-flag | `hog api call feature-flag-get-definition-by-key '{"key":"<KEY>"}'` | read |
| set-feature-flag | `hog api call feature-flag-enable` / `feature-flag-disable` (`{"id":<ID>,"version":<V>}`) and `feature-flag-set-release-condition-rollout` (`{"id","condition_index","rollout_percentage","version"}`); read the flag first for `id` and `version` | write |
| capture-event | none: `hog` has no capture command; send it from the product's SDK or the public capture endpoint, never from this adapter | n/a |

The tool names come from `hog api search` and may change with the catalog (`hog api refresh`); confirm with `hog api info <tool>` before a write. The project comes from the login or `HOG_PROJECT_ID`.

## Permissions

Reads are allowlisted in `allowed-tools`. Every `hog api call` of a write or destructive tool is not allowlisted and always prompts. Check a tool's kind with `hog api search`.

## Mechanics

Read `references/mechanics.md` before writing flags in PostHog.
