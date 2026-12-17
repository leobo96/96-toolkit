# feature-flags-launchdarkly

## feature-flags-launchdarkly

# feature-flags-launchdarkly

Use when the repo uses LaunchDarkly feature flags and a flag must be read or changed: the `ldcli` commands, the helper scripts, the permissions, and why a progressive rollout does not fit a flag that carries a number.

Plugin: `adapters`
User-invocable: false
Allowed tools: 'Bash(*/feature-flags-launchdarkly/scripts/ld-flag-get.sh:*), Bash(*/feature-flags-launchdarkly/scripts/ld-flag-set.sh:*), Bash(*/feature-flags-launchdarkly/scripts/ld-api.sh:*), Bash(ldcli flags get:*), Bash(ldcli flags list:*), Bash(ldcli projects list:*), Bash(ldcli environments list:*), Bash(ldcli config --list:*)'

## Source
Location: `plugins/integrations/skills/feature-flags-launchdarkly`

## Capabilities

See `SKILL.md` frontmatter `capabilities` block for inputs, outputs, preconditions, effects, and eval.

## References
- [SKILL.md](../../../plugins/integrations/skills/feature-flags-launchdarkly/SKILL.md)
- [ld-api.sh](../../../plugins/integrations/skills/feature-flags-launchdarkly/scripts/ld-api.sh)
- [ld-flag-get.sh](../../../plugins/integrations/skills/feature-flags-launchdarkly/scripts/ld-flag-get.sh)
- [ld-flag-set.sh](../../../plugins/integrations/skills/feature-flags-launchdarkly/scripts/ld-flag-set.sh)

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
