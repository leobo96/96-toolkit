# leo-adapters-launchdarkly

Use when the repo uses LaunchDarkly feature flags and a flag must be read or changed: the `ldcli` commands, the helper scripts, the permissions, and why a progressive rollout does not fit a flag that carries a number.

Plugin: `leo-infra-adapters`
User-invocable: false
Allowed tools: 'Bash(*/leo-adapters-launchdarkly/scripts/ld-flag-get.sh:*), Bash(*/leo-adapters-launchdarkly/scripts/ld-flag-set.sh:*), Bash(*/leo-adapters-launchdarkly/scripts/ld-api.sh:*), Bash(ldcli flags get:*), Bash(ldcli flags list:*), Bash(ldcli projects list:*), Bash(ldcli environments list:*), Bash(ldcli config --list:*)'

## Source
Location: `plugins/leo-infra-adapters/skills/leo-adapters-launchdarkly`

## Capabilities

See `SKILL.md` frontmatter `capabilities` block for inputs, outputs, preconditions, effects, and eval.

## References
- [SKILL.md](plugins/leo-infra-adapters/skills/leo-adapters-launchdarkly/SKILL.md)
- [ld-api.sh](plugins/leo-infra-adapters/skills/leo-adapters-launchdarkly/scripts/ld-api.sh)
- [ld-flag-get.sh](plugins/leo-infra-adapters/skills/leo-adapters-launchdarkly/scripts/ld-flag-get.sh)
- [ld-flag-set.sh](plugins/leo-infra-adapters/skills/leo-adapters-launchdarkly/scripts/ld-flag-set.sh)