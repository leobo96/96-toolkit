# sentry-monitoring

## sentry-monitoring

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
- [SKILL.md](../../../plugins/integrations/skills/sentry-monitoring/SKILL.md)
- [triage.md](../../../plugins/integrations/skills/sentry-monitoring/references/triage.md)
- [sentry-api.sh](../../../plugins/integrations/skills/sentry-monitoring/scripts/sentry-api.sh)
- [sentry-issue.sh](../../../plugins/integrations/skills/sentry-monitoring/scripts/sentry-issue.sh)
- [sentry-issues.sh](../../../plugins/integrations/skills/sentry-monitoring/scripts/sentry-issues.sh)
- [sentry-resolve.sh](../../../plugins/integrations/skills/sentry-monitoring/scripts/sentry-resolve.sh)

---

## Plugin: `integrations`

**17 skill(s):**

- [`analytics-port`](skills/analytics-port.md)
- [`posthog-analytics`](skills/posthog-analytics.md)
- [`artifact-claude-generating`](skills/artifact-claude-generating.md)
- [`artifact-local-serving`](skills/artifact-local-serving.md)
- [`artifact-port`](skills/artifact-port.md)
- [`slack-chatting`](skills/slack-chatting.md)
- [`error-monitor-port`](skills/error-monitor-port.md)
- [`sentry-monitoring`](skills/sentry-monitoring.md)
- [`launchdarkly-flags`](skills/launchdarkly-flags.md)
- [`library-docs-port`](skills/library-docs-port.md)
- [`intercom-support`](skills/intercom-support.md)
- [`support-inbox-port`](skills/support-inbox-port.md)
- [`airtable-tables`](skills/airtable-tables.md)
- [`linear-tracker`](skills/linear-tracker.md)
- [`tracker-port`](skills/tracker-port.md)
- [`adapters-vocabulary`](skills/adapters-vocabulary.md)
- [`vocabulary-port`](skills/vocabulary-port.md)
