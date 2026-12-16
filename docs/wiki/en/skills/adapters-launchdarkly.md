# adapters-launchdarkly

## adapters-launchdarkly

# adapters-launchdarkly

Use when the repo uses LaunchDarkly feature flags and a flag must be read or changed: the `ldcli` commands, the helper scripts, the permissions, and why a progressive rollout does not fit a flag that carries a number.

Plugin: `adapters`
User-invocable: false
Allowed tools: 'Bash(*/adapters-launchdarkly/scripts/ld-flag-get.sh:*), Bash(*/adapters-launchdarkly/scripts/ld-flag-set.sh:*), Bash(*/adapters-launchdarkly/scripts/ld-api.sh:*), Bash(ldcli flags get:*), Bash(ldcli flags list:*), Bash(ldcli projects list:*), Bash(ldcli environments list:*), Bash(ldcli config --list:*)'

## Source
Location: `plugins/adapters/skills/adapters-launchdarkly`

## Capabilities

See `SKILL.md` frontmatter `capabilities` block for inputs, outputs, preconditions, effects, and eval.

## References
- [SKILL.md](../../../plugins/adapters/skills/adapters-launchdarkly/SKILL.md)
- [ld-api.sh](../../../plugins/adapters/skills/adapters-launchdarkly/scripts/ld-api.sh)
- [ld-flag-get.sh](../../../plugins/adapters/skills/adapters-launchdarkly/scripts/ld-flag-get.sh)
- [ld-flag-set.sh](../../../plugins/adapters/skills/adapters-launchdarkly/scripts/ld-flag-set.sh)

---

## Plugin: `adapters`

**9 skill(s):**

- [`adapters-airtable`](skills/adapters-airtable.md)
- [`adapters-claude-artifact`](skills/adapters-claude-artifact.md)
- [`adapters-intercom`](skills/adapters-intercom.md)
- [`adapters-launchdarkly`](skills/adapters-launchdarkly.md)
- [`adapters-linear`](skills/adapters-linear.md)
- [`adapters-posthog`](skills/adapters-posthog.md)
- [`adapters-sentry`](skills/adapters-sentry.md)
- [`adapters-slack`](skills/adapters-slack.md)
- [`adapters-vocabulary`](skills/adapters-vocabulary.md)
