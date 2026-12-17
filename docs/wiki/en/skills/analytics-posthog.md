# analytics-posthog

## analytics-posthog

# analytics-posthog

Use when the repo's `Analytics` is PostHog and an analytics operation is needed: which `hog` CLI command serves each port operation, and the permissions.

Plugin: `adapters`
User-invocable: false
Allowed tools: 'Bash(hog query run:*), Bash(hog query check:*), Bash(hog auth status:*), Bash(hog api call insights-list:*), Bash(hog api call insight-get:*), Bash(hog api call feature-flag-get-all:*), Bash(hog api call feature-flag-get-definition-by-key:*), Bash(hog api search:*), Bash(hog api info:*), Bash(hog api schema:*)'

## Source
Location: `plugins/integrations/skills/analytics-posthog`

## Capabilities

See `SKILL.md` frontmatter `capabilities` block for inputs, outputs, preconditions, effects, and eval.

## References
- [SKILL.md](../../../plugins/integrations/skills/analytics-posthog/SKILL.md)
- [mechanics.md](../../../plugins/integrations/skills/analytics-posthog/references/mechanics.md)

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
