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
