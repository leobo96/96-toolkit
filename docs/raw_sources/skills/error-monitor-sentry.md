# error-monitor-sentry

Use when the repo's `Error monitoring` is Sentry and an error-monitor operation is needed: the CLI and REST commands that serve each port operation, the helper scripts for recurring queries, and the permissions.

Plugin: `adapters`
User-invocable: false
Allowed tools: 'Bash(*/error-monitor-sentry/scripts/sentry-issues.sh:*), Bash(*/error-monitor-sentry/scripts/sentry-issue.sh:*), Bash(*/error-monitor-sentry/scripts/sentry-api.sh:*), Bash(*/error-monitor-sentry/scripts/sentry-resolve.sh:*), Bash(sentry-cli organizations list:*), Bash(sentry-cli projects list:*)'

## Source
Location: `plugins/integrations/skills/error-monitor-sentry`

## Capabilities

See `SKILL.md` frontmatter `capabilities` block for inputs, outputs, preconditions, effects, and eval.

## References
- [SKILL.md](plugins/integrations/skills/error-monitor-sentry/SKILL.md)
- [triage.md](plugins/integrations/skills/error-monitor-sentry/references/triage.md)
- [sentry-api.sh](plugins/integrations/skills/error-monitor-sentry/scripts/sentry-api.sh)
- [sentry-issue.sh](plugins/integrations/skills/error-monitor-sentry/scripts/sentry-issue.sh)
- [sentry-issues.sh](plugins/integrations/skills/error-monitor-sentry/scripts/sentry-issues.sh)
- [sentry-resolve.sh](plugins/integrations/skills/error-monitor-sentry/scripts/sentry-resolve.sh)