# launchdarkly-flags

## launchdarkly-flags

# launchdarkly-flags

Use when the repo uses LaunchDarkly feature flags and a flag must be read or changed: the `ldcli` commands, the helper scripts, the permissions, and why a progressive rollout does not fit a flag that carries a number.

Plugin: `adapters`
User-invocable: false
Allowed tools: 'Bash(*/launchdarkly-flags/scripts/ld-flag-get.sh:*), Bash(*/launchdarkly-flags/scripts/ld-flag-set.sh:*), Bash(*/launchdarkly-flags/scripts/ld-api.sh:*), Bash(ldcli flags get:*), Bash(ldcli flags list:*), Bash(ldcli projects list:*), Bash(ldcli environments list:*), Bash(ldcli config --list:*)'

## Source
Location: `plugins/integrations/skills/launchdarkly-flags`

## Capabilities

See `SKILL.md` frontmatter `capabilities` block for inputs, outputs, preconditions, effects, and eval.

## References
- [SKILL.md](../../../plugins/integrations/skills/launchdarkly-flags/SKILL.md)
- [ld-api.sh](../../../plugins/integrations/skills/launchdarkly-flags/scripts/ld-api.sh)
- [ld-flag-get.sh](../../../plugins/integrations/skills/launchdarkly-flags/scripts/ld-flag-get.sh)
- [ld-flag-set.sh](../../../plugins/integrations/skills/launchdarkly-flags/scripts/ld-flag-set.sh)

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
