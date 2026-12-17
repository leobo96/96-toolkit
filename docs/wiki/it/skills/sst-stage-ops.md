# sst-stage-ops

## sst-stage-ops

# sst-stage-ops

Use when a change removes a CloudFormation export (two-wave plan), when an error-monitoring issue is a missing or unbound secret, or when fully wiping a personal or throwaway SST stage to zero resources. SST and CDK repos; wipe is irreversible.

Plugin: `platform`
User-invocable: false
Allowed tools: 

## Source
Location: `plugins/platform/skills/sst-stage-ops`

## Capabilities

See `SKILL.md` frontmatter `capabilities` block for inputs, outputs, preconditions, effects, and eval.

## References
- [SKILL.md](../../../plugins/platform/skills/sst-stage-ops/SKILL.md)
- [ephemeral-resource-hygiene.md](../../../plugins/platform/skills/sst-stage-ops/references/ephemeral-resource-hygiene.md)
- [failures-and-retries.md](../../../plugins/platform/skills/sst-stage-ops/references/failures-and-retries.md)
- [fix-secret-issue.md](../../../plugins/platform/skills/sst-stage-ops/references/fix-secret-issue.md)
- [full-wipe-stage.md](../../../plugins/platform/skills/sst-stage-ops/references/full-wipe-stage.md)
- [non-stack-sweep.md](../../../plugins/platform/skills/sst-stage-ops/references/non-stack-sweep.md)
- [remove-cfn-export.md](../../../plugins/platform/skills/sst-stage-ops/references/remove-cfn-export.md)

---

## Plugin: `platform`

**8 skill(s):**

- [`git-flow-release`](skills/git-flow-release.md)
- [`merge-gate`](skills/merge-gate.md)
- [`persisted-schema-migration`](skills/persisted-schema-migration.md)
- [`platform-agent-soul`](skills/platform-agent-soul.md)
- [`pr-hygiene-gate`](skills/pr-hygiene-gate.md)
- [`preflight-checks`](skills/preflight-checks.md)
- [`satellite-app-linking`](skills/satellite-app-linking.md)
- [`sst-stage-ops`](skills/sst-stage-ops.md)
