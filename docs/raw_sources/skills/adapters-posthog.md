# adapters-posthog

Use when the repo's `Analytics` is PostHog and an analytics operation is needed: which `hog` CLI command serves each port operation, and the permissions.

Plugin: `adapters`
User-invocable: false
Allowed tools: 'Bash(hog query run:*), Bash(hog query check:*), Bash(hog auth status:*), Bash(hog api call insights-list:*), Bash(hog api call insight-get:*), Bash(hog api call feature-flag-get-all:*), Bash(hog api call feature-flag-get-definition-by-key:*), Bash(hog api search:*), Bash(hog api info:*), Bash(hog api schema:*)'

## Source
Location: `plugins/adapters/skills/adapters-posthog`

## Capabilities

See `SKILL.md` frontmatter `capabilities` block for inputs, outputs, preconditions, effects, and eval.

## References
- [SKILL.md](plugins/adapters/skills/adapters-posthog/SKILL.md)
- [mechanics.md](plugins/adapters/skills/adapters-posthog/references/mechanics.md)