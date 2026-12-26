# docs-rules

Use when auditing that every doc produced is saved in docs/raw_sources/ (committed) or .docs/ (gitignored working docs) as the source of truth, and that the curate-wiki process reads from raw_sources to keep the wiki updated.

Plugin: `documentation`
User-invocable: false
Allowed tools: 

## Source
Location: `plugins/documentation/skills/docs-rules`

## Capabilities

See `SKILL.md` frontmatter `capabilities` block for inputs, outputs, preconditions, effects, and eval.

## References
- [SKILL.md](plugins/documentation/skills/docs-rules/SKILL.md)
- [adr-and-drift.md](plugins/documentation/skills/docs-rules/references/adr-and-drift.md)
- [execution.md](plugins/documentation/skills/docs-rules/references/execution.md)
- [release-coverage-map.md](plugins/documentation/skills/docs-rules/references/release-coverage-map.md)