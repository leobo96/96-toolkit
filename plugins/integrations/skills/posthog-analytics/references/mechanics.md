# PostHog mechanics

Run `hog auth login` to authenticate (or set `HOG_PERSONAL_API_KEY` and `HOG_PROJECT_ID`). The CLI is the default; do not use PostHog's MCP tools.

Run `hog <cmd> --help` to see flags for each command. The project comes from the login or `HOG_PROJECT_ID`.

Events and insights are read-only. Capture and feature-flag writes always prompt before executing.
