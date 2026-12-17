---
name: error-monitor-sentry
description: Use when the repo's `Error monitoring` is Sentry and an error-monitor operation is needed: the CLI and REST commands that serve each port operation, the helper scripts for recurring queries, and the permissions.
allowed-tools: 'Bash(*/error-monitor-sentry/scripts/sentry-issues.sh:*), Bash(*/error-monitor-sentry/scripts/sentry-issue.sh:*), Bash(*/error-monitor-sentry/scripts/sentry-api.sh:*), Bash(*/error-monitor-sentry/scripts/sentry-resolve.sh:*), Bash(sentry-cli organizations list:*), Bash(sentry-cli projects list:*)'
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


# Sentry adapter

Binds the error-monitor port to `sentry-cli` and Sentry's REST API, authenticated with a personal `sntryu_` token in `~/.sentryclirc` (`token=`). Do not use the claude.ai Sentry MCP: its org access can be denied (403). The org slug comes from the repo's vocabulary (`Error monitoring` / `Sentry org`), passed as `SENTRY_ORG` (Plannix: `plannix-inc`; `plannix` returns 403).

## Operations
| Port operation | Command | Kind |
|---|---|---|
| find-organizations | `sentry-cli organizations list` | read |
| find-projects | `sentry-cli projects list --org <org>` | read |
| search-issues | `scripts/sentry-issues.sh <query> [period]` | read |
| get-resource | `scripts/sentry-issue.sh <issue-id>` | read |
| search-events | `GET /organizations/<org>/issues/<id>/events/` via `scripts/sentry-api.sh` | read |
| update-issue | `scripts/sentry-resolve.sh <issue-id> <next-release\|now\|reopen>` | write |

Short IDs (`BACKENDV2-37P`) are not accepted by the REST issue endpoint: `sentry-issues.sh` prints the numeric `id` next to the short ID; use that.

## Scripts (`scripts/`)
- `sentry-api.sh <METHOD> <path> [json]`: authed call to `$SENTRY_URL/api/0/<path>` (default `https://sentry.io`; set `SENTRY_URL` to the region host, e.g. `https://us.sentry.io`); token never printed or shown in `ps`; HTTP errors exit non-zero.
- `sentry-issues.sh <query> [period]`: id, shortId, status, count, title (default `is:unresolved`, `14d`).
- `sentry-issue.sh <numeric-id>`: one issue's summary.
- `sentry-resolve.sh <numeric-id> <mode>`: resolve in next release, now, or reopen.

## Permissions
Read `references/triage.md` for query, environment, token and write details when triaging. Reads are allowlisted. `sentry-resolve.sh` mutates and always prompts. Log-only fixes resolve in next release; with a `Release branch`, fixed-bug issues stay open until the promotion deploy is green.
