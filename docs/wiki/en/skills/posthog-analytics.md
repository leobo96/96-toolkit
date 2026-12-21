# posthog-analytics

## posthog-analytics

# posthog-analytics

Use when the repo's `Analytics` is PostHog and an analytics operation is needed: which `hog` CLI command serves each port operation, and the permissions.

Plugin: `adapters`
User-invocable: false
Allowed tools: 'Bash(hog query run:*), Bash(hog query check:*), Bash(hog auth status:*), Bash(hog api call insights-list:*), Bash(hog api call insight-get:*), Bash(hog api call feature-flag-get-all:*), Bash(hog api call feature-flag-get-definition-by-key:*), Bash(hog api search:*), Bash(hog api info:*), Bash(hog api schema:*)'

## Source
Location: `plugins/integrations/skills/posthog-analytics`

## Capabilities

See `SKILL.md` frontmatter `capabilities` block for inputs, outputs, preconditions, effects, and eval.

## References
- [SKILL.md](../../../plugins/integrations/skills/posthog-analytics/SKILL.md)
- [mechanics.md](../../../plugins/integrations/skills/posthog-analytics/references/mechanics.md)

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
