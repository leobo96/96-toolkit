# PostHog mechanics

Read `posthog auth login` to authenticate with your personal API key. The CLI is the default; do not use PostHog's MCP tools.

Run `posthog <cmd> --help` to see flags for each command. All commands take `--project <ID>` to scope to a project.

Events and insights are read-only. Capture and feature-flag writes always prompt before executing.
