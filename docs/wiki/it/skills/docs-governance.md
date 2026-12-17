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

**13 skill(s):**

- [`create-slides-artifact`](skills/create-slides-artifact.md)
- [`curate-wiki`](skills/curate-wiki.md)
- [`decision-artifact`](skills/decision-artifact.md)
- [`docs-governance`](skills/docs-governance.md)
- [`handoff`](skills/handoff.md)
- [`librarian-builder-agent-soul`](skills/librarian-builder-agent-soul.md)
- [`librarian-reviewer-agent-soul`](skills/librarian-reviewer-agent-soul.md)
- [`rebuild-wiki`](skills/rebuild-wiki.md)
- [`use-case-docs-consistency-audit`](skills/use-case-docs-consistency-audit.md)
- [`use-case-write-docs`](skills/use-case-write-docs.md)
- [`use-case-write-support-articles`](skills/use-case-write-support-articles.md)
- [`wiki-guidelines`](skills/wiki-guidelines.md)
- [`write-team-messages`](skills/write-team-messages.md)
