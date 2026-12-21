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
- [SKILL.md](plugins/integrations/skills/slack-chatting/SKILL.md)
- [slack-api.sh](plugins/integrations/skills/slack-chatting/scripts/slack-api.sh)