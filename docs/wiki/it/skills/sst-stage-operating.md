# sst-stage-operating

## sst-stage-operating

# sst-stage-operating

Use when a change removes a CloudFormation export (two-wave plan), when an error-monitoring issue is a missing or unbound secret, or when fully wiping a personal or throwaway SST stage to zero resources. SST and CDK repos; wipe is irreversible.

Plugin: `platform`
User-invocable: false
Allowed tools: 

## Source
Location: `plugins/platform/skills/sst-stage-operating`

## Capabilities

See `SKILL.md` frontmatter `capabilities` block for inputs, outputs, preconditions, effects, and eval.

## References
- [SKILL.md](../../../plugins/platform/skills/sst-stage-operating/SKILL.md)
- [ephemeral-resource-hygiene.md](../../../plugins/platform/skills/sst-stage-operating/references/ephemeral-resource-hygiene.md)
- [failures-and-retries.md](../../../plugins/platform/skills/sst-stage-operating/references/failures-and-retries.md)
- [fix-secret-issue.md](../../../plugins/platform/skills/sst-stage-operating/references/fix-secret-issue.md)
- [full-wipe-stage.md](../../../plugins/platform/skills/sst-stage-operating/references/full-wipe-stage.md)
- [non-stack-sweep.md](../../../plugins/platform/skills/sst-stage-operating/references/non-stack-sweep.md)
- [remove-cfn-export.md](../../../plugins/platform/skills/sst-stage-operating/references/remove-cfn-export.md)

---

## Plugin: `platform`

**8 skill(s):**

- [`releases-releasing`](skills/releases-releasing.md)
- [`merge-gating`](skills/merge-gating.md)
- [`migration-schema-persisting`](skills/migration-schema-persisting.md)
- [`platform-agent-soul`](skills/platform-agent-soul.md)
- [`pr-hygiene-gating`](skills/pr-hygiene-gating.md)
- [`use-case-checks-preflight`](skills/use-case-checks-preflight.md)
- [`satellite-app-linking`](skills/satellite-app-linking.md)
- [`sst-stage-operating`](skills/sst-stage-operating.md)
