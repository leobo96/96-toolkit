# artifact-port

## artifact-port

# artifact-port

Use when a skill has a finished HTML page (a plan, a report, a decisions page) to publish or update and must not name a host: this is the artifact port, it defines the operations and picks the adapter by the repo's `Artifacts` key, falling back to a local file when the host is not connected.

Plugin: `ports`
User-invocable: false
Allowed tools: 

## Source
Location: `plugins/ports/skills/artifact-port`

## Capabilities

See `SKILL.md` frontmatter `capabilities` block for inputs, outputs, preconditions, effects, and eval.

## References
- [SKILL.md](../../../plugins/ports/skills/artifact-port/SKILL.md)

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
