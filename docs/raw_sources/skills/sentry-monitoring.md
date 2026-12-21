# sentry-monitoring

Use when the repo's `Error monitoring` is Sentry and an error-monitor operation is needed: the CLI and REST commands that serve each port operation, the helper scripts for recurring queries, and the permissions.

Plugin: `adapters`
User-invocable: false
Allowed tools: 'Bash(*/sentry-monitoring/scripts/sentry-issues.sh:*), Bash(*/sentry-monitoring/scripts/sentry-issue.sh:*), Bash(*/sentry-monitoring/scripts/sentry-api.sh:*), Bash(*/sentry-monitoring/scripts/sentry-resolve.sh:*), Bash(sentry-cli organizations list:*), Bash(sentry-cli projects list:*)'

## Source
Location: `plugins/integrations/skills/sentry-monitoring`

## Capabilities

See `SKILL.md` frontmatter `capabilities` block for inputs, outputs, preconditions, effects, and eval.

## References
- [SKILL.md](plugins/integrations/skills/sentry-monitoring/SKILL.md)
- [triage.md](plugins/integrations/skills/sentry-monitoring/references/triage.md)
- [sentry-api.sh](plugins/integrations/skills/sentry-monitoring/scripts/sentry-api.sh)
- [sentry-issue.sh](plugins/integrations/skills/sentry-monitoring/scripts/sentry-issue.sh)
- [sentry-issues.sh](plugins/integrations/skills/sentry-monitoring/scripts/sentry-issues.sh)
- [sentry-resolve.sh](plugins/integrations/skills/sentry-monitoring/scripts/sentry-resolve.sh)