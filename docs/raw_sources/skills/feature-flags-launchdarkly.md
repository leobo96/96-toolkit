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
- [SKILL.md](plugins/integrations/skills/feature-flags-launchdarkly/SKILL.md)
- [ld-api.sh](plugins/integrations/skills/feature-flags-launchdarkly/scripts/ld-api.sh)
- [ld-flag-get.sh](plugins/integrations/skills/feature-flags-launchdarkly/scripts/ld-flag-get.sh)
- [ld-flag-set.sh](plugins/integrations/skills/feature-flags-launchdarkly/scripts/ld-flag-set.sh)