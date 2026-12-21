# slack-chatting

## slack-chatting

# slack-chatting

Use when a skill needs to read Slack channels or threads, search messages or post one, with the Slack Web API through `curl` and no Slack MCP: the token, the method per operation, and the permissions.

Plugin: `adapters`
User-invocable: false
Allowed tools: 'Bash(*/slack-chatting/scripts/slack-api.sh conversations.history:*), Bash(*/slack-chatting/scripts/slack-api.sh conversations.replies:*), Bash(*/slack-chatting/scripts/slack-api.sh conversations.list:*), Bash(*/slack-chatting/scripts/slack-api.sh search.messages:*), Bash(*/slack-chatting/scripts/slack-api.sh users.info:*)'

## Source
Location: `plugins/integrations/skills/slack-chatting`

## Capabilities

See `SKILL.md` frontmatter `capabilities` block for inputs, outputs, preconditions, effects, and eval.

## References
- [SKILL.md](../../../plugins/integrations/skills/slack-chatting/SKILL.md)
- [slack-api.sh](../../../plugins/integrations/skills/slack-chatting/scripts/slack-api.sh)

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
