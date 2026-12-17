# chat-slack

## chat-slack

# chat-slack

Use when a skill needs to read Slack channels or threads, search messages or post one, with the Slack Web API through `curl` and no Slack MCP: the token, the method per operation, and the permissions.

Plugin: `adapters`
User-invocable: false
Allowed tools: 'Bash(*/chat-slack/scripts/slack-api.sh conversations.history:*), Bash(*/chat-slack/scripts/slack-api.sh conversations.replies:*), Bash(*/chat-slack/scripts/slack-api.sh conversations.list:*), Bash(*/chat-slack/scripts/slack-api.sh search.messages:*), Bash(*/chat-slack/scripts/slack-api.sh users.info:*)'

## Source
Location: `plugins/integrations/skills/chat-slack`

## Capabilities

See `SKILL.md` frontmatter `capabilities` block for inputs, outputs, preconditions, effects, and eval.

## References
- [SKILL.md](../../../plugins/integrations/skills/chat-slack/SKILL.md)
- [slack-api.sh](../../../plugins/integrations/skills/chat-slack/scripts/slack-api.sh)

---

## Plugin: `integrations`

**17 skill(s):**

- [`analytics-port`](skills/analytics-port.md)
- [`analytics-posthog`](skills/analytics-posthog.md)
- [`artifact-claude`](skills/artifact-claude.md)
- [`artifact-local`](skills/artifact-local.md)
- [`artifact-port`](skills/artifact-port.md)
- [`chat-slack`](skills/chat-slack.md)
- [`error-monitor-port`](skills/error-monitor-port.md)
- [`error-monitor-sentry`](skills/error-monitor-sentry.md)
- [`feature-flags-launchdarkly`](skills/feature-flags-launchdarkly.md)
- [`library-docs-port`](skills/library-docs-port.md)
- [`support-inbox-intercom`](skills/support-inbox-intercom.md)
- [`support-inbox-port`](skills/support-inbox-port.md)
- [`tables-airtable`](skills/tables-airtable.md)
- [`tracker-linear`](skills/tracker-linear.md)
- [`tracker-port`](skills/tracker-port.md)
- [`vocabulary-adapters`](skills/vocabulary-adapters.md)
- [`vocabulary-port`](skills/vocabulary-port.md)
