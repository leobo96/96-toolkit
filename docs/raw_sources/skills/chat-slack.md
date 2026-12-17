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
- [SKILL.md](plugins/integrations/skills/chat-slack/SKILL.md)
- [slack-api.sh](plugins/integrations/skills/chat-slack/scripts/slack-api.sh)