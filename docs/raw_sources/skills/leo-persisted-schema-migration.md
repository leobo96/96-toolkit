# leo-persisted-schema-migration

Use when changing a persisted row's stored shape or renaming persisted keys the web reads, or deciding whether two PRs ship separately (backfills, projections, schema). Deploy-safe multi-PR migration; needs `Release branch`, `Data store`, `Identity stores`.

Plugin: `leo-domain-platform`
User-invocable: false
Allowed tools: 

## Source
Location: `plugins/leo-domain-platform/skills/leo-persisted-schema-migration`

## Capabilities

See `SKILL.md` frontmatter `capabilities` block for inputs, outputs, preconditions, effects, and eval.

## References
- [SKILL.md](plugins/leo-domain-platform/skills/leo-persisted-schema-migration/SKILL.md)
- [release-sequencing.md](plugins/leo-domain-platform/skills/leo-persisted-schema-migration/references/release-sequencing.md)
- [stored-shape-execution.md](plugins/leo-domain-platform/skills/leo-persisted-schema-migration/references/stored-shape-execution.md)