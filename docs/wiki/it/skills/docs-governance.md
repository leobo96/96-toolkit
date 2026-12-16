# docs-governance

## docs-governance

# docs-governance

Use when auditing that every doc produced is saved in docs/raw_sources/ (committed) or .docs/ (gitignored working docs) as the source of truth, and that the curate-wiki process reads from raw_sources to keep the wiki updated.

Plugin: `documentation`
User-invocable: false
Allowed tools: 

## Source
Location: `plugins/documentation/skills/docs-governance`

## Capabilities

See `SKILL.md` frontmatter `capabilities` block for inputs, outputs, preconditions, effects, and eval.

## References
- [SKILL.md](../../../plugins/documentation/skills/docs-governance/SKILL.md)
- [adr-and-drift.md](../../../plugins/documentation/skills/docs-governance/references/adr-and-drift.md)
- [execution.md](../../../plugins/documentation/skills/docs-governance/references/execution.md)
- [release-coverage-map.md](../../../plugins/documentation/skills/docs-governance/references/release-coverage-map.md)

---

## Plugin: `documentation`

**3 skill(s):**

- [`docs-governance`](skills/docs-governance.md)
- [`rebuild-wiki`](skills/rebuild-wiki.md)
- [`wiki-guidelines`](skills/wiki-guidelines.md)
