# adapters-sentry

Use when the repo's `Error monitoring` is Sentry and an error-monitor operation is needed: the CLI and REST commands that serve each port operation, the helper scripts for recurring queries, and the permissions.

Plugin: `adapters`
User-invocable: false
Allowed tools: 'Bash(*/adapters-sentry/scripts/sentry-issues.sh:*), Bash(*/adapters-sentry/scripts/sentry-issue.sh:*), Bash(*/adapters-sentry/scripts/sentry-api.sh:*), Bash(*/adapters-sentry/scripts/sentry-resolve.sh:*), Bash(sentry-cli organizations list:*), Bash(sentry-cli projects list:*)'

## Source
Location: `plugins/adapters/skills/adapters-sentry`

## Capabilities

See `SKILL.md` frontmatter `capabilities` block for inputs, outputs, preconditions, effects, and eval.

## References
- [SKILL.md](plugins/adapters/skills/adapters-sentry/SKILL.md)
- [triage.md](plugins/adapters/skills/adapters-sentry/references/triage.md)
- [sentry-api.sh](plugins/adapters/skills/adapters-sentry/scripts/sentry-api.sh)
- [sentry-issue.sh](plugins/adapters/skills/adapters-sentry/scripts/sentry-issue.sh)
- [sentry-issues.sh](plugins/adapters/skills/adapters-sentry/scripts/sentry-issues.sh)
- [sentry-resolve.sh](plugins/adapters/skills/adapters-sentry/scripts/sentry-resolve.sh)