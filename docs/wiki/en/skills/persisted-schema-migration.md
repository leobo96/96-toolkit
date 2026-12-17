# persisted-schema-migration

## persisted-schema-migration

# persisted-schema-migration

Use when changing a persisted row's stored shape or renaming persisted keys the web reads, or deciding whether two PRs ship separately (backfills, projections, schema). Deploy-safe multi-PR migration; needs `Release branch`, `Data store`, `Identity stores`.

Plugin: `platform`
User-invocable: false
Allowed tools: 

## Source
Location: `plugins/platform/skills/persisted-schema-migration`

## Capabilities

See `SKILL.md` frontmatter `capabilities` block for inputs, outputs, preconditions, effects, and eval.

## References
- [SKILL.md](../../../plugins/platform/skills/persisted-schema-migration/SKILL.md)
- [release-sequencing.md](../../../plugins/platform/skills/persisted-schema-migration/references/release-sequencing.md)
- [stored-shape-execution.md](../../../plugins/platform/skills/persisted-schema-migration/references/stored-shape-execution.md)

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
