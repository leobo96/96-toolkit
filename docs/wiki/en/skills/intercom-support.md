# intercom-support

## intercom-support

# intercom-support

Use when the repo's `Support inbox` is Intercom and a support-inbox operation is needed: which Intercom CLI (`fin`) command serves each port operation, signing in with an access token, and the permissions.

Plugin: `adapters`
User-invocable: false
Allowed tools: 'Bash(fin conversations list:*), Bash(fin conversations get:*), Bash(fin conversations search:*), Bash(fin tickets search:*), Bash(fin tickets get:*), Bash(fin ticket-types list:*), Bash(fin articles list:*), Bash(fin articles get:*), Bash(fin articles search:*), Bash(fin me:*), Bash(npx --yes @intercom/cli conversations list:*), Bash(npx --yes @intercom/cli conversations get:*), Bash(npx --yes @intercom/cli conversations search:*), Bash(npx --yes @intercom/cli articles list:*), Bash(npx --yes @intercom/cli articles get:*), Bash(npx --yes @intercom/cli articles search:*), Bash(npx --yes @intercom/cli me:*)'

## Source
Location: `plugins/integrations/skills/intercom-support`

## Capabilities

See `SKILL.md` frontmatter `capabilities` block for inputs, outputs, preconditions, effects, and eval.

## References
- [SKILL.md](../../../plugins/integrations/skills/intercom-support/SKILL.md)
- [mechanics.md](../../../plugins/integrations/skills/intercom-support/references/mechanics.md)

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
