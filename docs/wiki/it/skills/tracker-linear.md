# tracker-linear

## tracker-linear

# tracker-linear

Use when the repo's `Tracker` is Linear and a tracker operation is needed: which `linear` CLI command serves each port operation, the helper scripts for recurring queries, and the permissions.

Plugin: `adapters`
User-invocable: false
Allowed tools: 'Bash(linear issue query:*), Bash(linear issue view:*), Bash(linear issue comment list:*), Bash(linear issue mine:*), Bash(linear team:*), Bash(linear cycle:*), Bash(linear user:*), Bash(linear project:*), Bash(linear label:*), Bash(linear auth whoami:*), Bash(linear schema:*)'

## Source
Location: `plugins/integrations/skills/tracker-linear`

## Capabilities

See `SKILL.md` frontmatter `capabilities` block for inputs, outputs, preconditions, effects, and eval.

## References
- [SKILL.md](../../../plugins/integrations/skills/tracker-linear/SKILL.md)
- [mechanics.md](../../../plugins/integrations/skills/tracker-linear/references/mechanics.md)
- [create-issue.sh](../../../plugins/integrations/skills/tracker-linear/scripts/create-issue.sh)
- [find-duplicates.sh](../../../plugins/integrations/skills/tracker-linear/scripts/find-duplicates.sh)
- [my-open.sh](../../../plugins/integrations/skills/tracker-linear/scripts/my-open.sh)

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
