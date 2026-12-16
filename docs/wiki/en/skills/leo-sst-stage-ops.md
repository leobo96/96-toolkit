# leo-sst-stage-ops

## leo-sst-stage-ops

# leo-sst-stage-ops

Use when a change removes a CloudFormation export (two-wave plan), when an error-monitoring issue is a missing or unbound secret, or when fully wiping a personal or throwaway SST stage to zero resources. SST and CDK repos; wipe is irreversible.

Plugin: `leo-domain-platform`
User-invocable: false
Allowed tools: 

## Source
Location: `plugins/leo-domain-platform/skills/leo-sst-stage-ops`

## Capabilities

See `SKILL.md` frontmatter `capabilities` block for inputs, outputs, preconditions, effects, and eval.

## References
- [SKILL.md](plugins/leo-domain-platform/skills/leo-sst-stage-ops/SKILL.md)
- [ephemeral-resource-hygiene.md](plugins/leo-domain-platform/skills/leo-sst-stage-ops/references/ephemeral-resource-hygiene.md)
- [failures-and-retries.md](plugins/leo-domain-platform/skills/leo-sst-stage-ops/references/failures-and-retries.md)
- [fix-secret-issue.md](plugins/leo-domain-platform/skills/leo-sst-stage-ops/references/fix-secret-issue.md)
- [full-wipe-stage.md](plugins/leo-domain-platform/skills/leo-sst-stage-ops/references/full-wipe-stage.md)
- [non-stack-sweep.md](plugins/leo-domain-platform/skills/leo-sst-stage-ops/references/non-stack-sweep.md)
- [remove-cfn-export.md](plugins/leo-domain-platform/skills/leo-sst-stage-ops/references/remove-cfn-export.md)

---

## Plugin: `leo-domain-platform`

**7 skill(s):**

- [`leo-git-flow-release`](skills/leo-git-flow-release.md)
- [`leo-merge-gate`](skills/leo-merge-gate.md)
- [`leo-persisted-schema-migration`](skills/leo-persisted-schema-migration.md)
- [`leo-pr-hygiene-gate`](skills/leo-pr-hygiene-gate.md)
- [`leo-preflight-checks`](skills/leo-preflight-checks.md)
- [`leo-satellite-app-linking`](skills/leo-satellite-app-linking.md)
- [`leo-sst-stage-ops`](skills/leo-sst-stage-ops.md)
