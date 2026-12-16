# leo-adapters-slack

Use when a skill needs to read Slack channels or threads, search messages or post one, with the Slack Web API through `curl` and no Slack MCP: the token, the method per operation, and the permissions.

Plugin: `leo-infra-adapters`
User-invocable: false
Allowed tools: 'Bash(*/leo-adapters-slack/scripts/slack-api.sh conversations.history:*), Bash(*/leo-adapters-slack/scripts/slack-api.sh conversations.replies:*), Bash(*/leo-adapters-slack/scripts/slack-api.sh conversations.list:*), Bash(*/leo-adapters-slack/scripts/slack-api.sh search.messages:*), Bash(*/leo-adapters-slack/scripts/slack-api.sh users.info:*)'

## Source
Location: `plugins/leo-infra-adapters/skills/leo-adapters-slack`

## Capabilities

See `SKILL.md` frontmatter `capabilities` block for inputs, outputs, preconditions, effects, and eval.

## References
- [SKILL.md](plugins/leo-infra-adapters/skills/leo-adapters-slack/SKILL.md)
- [slack-api.sh](plugins/leo-infra-adapters/skills/leo-adapters-slack/scripts/slack-api.sh)