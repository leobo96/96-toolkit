# adapters-slack

## adapters-slack

# adapters-slack

Use when a skill needs to read Slack channels or threads, search messages or post one, with the Slack Web API through `curl` and no Slack MCP: the token, the method per operation, and the permissions.

Plugin: `adapters`
User-invocable: false
Allowed tools: 'Bash(*/adapters-slack/scripts/slack-api.sh conversations.history:*), Bash(*/adapters-slack/scripts/slack-api.sh conversations.replies:*), Bash(*/adapters-slack/scripts/slack-api.sh conversations.list:*), Bash(*/adapters-slack/scripts/slack-api.sh search.messages:*), Bash(*/adapters-slack/scripts/slack-api.sh users.info:*)'

## Source
Location: `plugins/adapters/skills/adapters-slack`

## Capabilities

See `SKILL.md` frontmatter `capabilities` block for inputs, outputs, preconditions, effects, and eval.

## References
- [SKILL.md](../../../plugins/adapters/skills/adapters-slack/SKILL.md)
- [slack-api.sh](../../../plugins/adapters/skills/adapters-slack/scripts/slack-api.sh)

---

## Plugin: `adapters`

**9 skill(s):**

- [`adapters-airtable`](skills/adapters-airtable.md)
- [`adapters-claude-artifact`](skills/adapters-claude-artifact.md)
- [`adapters-intercom`](skills/adapters-intercom.md)
- [`adapters-launchdarkly`](skills/adapters-launchdarkly.md)
- [`adapters-linear`](skills/adapters-linear.md)
- [`adapters-posthog`](skills/adapters-posthog.md)
- [`adapters-sentry`](skills/adapters-sentry.md)
- [`adapters-slack`](skills/adapters-slack.md)
- [`adapters-vocabulary`](skills/adapters-vocabulary.md)
