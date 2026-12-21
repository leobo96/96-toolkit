# linear-tracker

## linear-tracker

# linear-tracker

Use when the repo's `Tracker` is Linear and a tracker operation is needed: which `linear` CLI command serves each port operation, the helper scripts for recurring queries, and the permissions.

Plugin: `adapters`
User-invocable: false
Allowed tools: 'Bash(linear issue query:*), Bash(linear issue view:*), Bash(linear issue comment list:*), Bash(linear issue mine:*), Bash(linear team:*), Bash(linear cycle:*), Bash(linear user:*), Bash(linear project:*), Bash(linear label:*), Bash(linear auth whoami:*), Bash(linear schema:*)'

## Source
Location: `plugins/integrations/skills/linear-tracker`

## Capabilities

See `SKILL.md` frontmatter `capabilities` block for inputs, outputs, preconditions, effects, and eval.

## References
- [SKILL.md](../../../plugins/integrations/skills/linear-tracker/SKILL.md)
- [mechanics.md](../../../plugins/integrations/skills/linear-tracker/references/mechanics.md)
- [create-issue.sh](../../../plugins/integrations/skills/linear-tracker/scripts/create-issue.sh)
- [find-duplicates.sh](../../../plugins/integrations/skills/linear-tracker/scripts/find-duplicates.sh)
- [my-open.sh](../../../plugins/integrations/skills/linear-tracker/scripts/my-open.sh)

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
