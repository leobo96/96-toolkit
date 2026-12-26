# docs-rules

## docs-rules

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
- [SKILL.md](../../../plugins/documentation/skills/docs-rules/SKILL.md)
- [adr-and-drift.md](../../../plugins/documentation/skills/docs-rules/references/adr-and-drift.md)
- [execution.md](../../../plugins/documentation/skills/docs-rules/references/execution.md)
- [release-coverage-map.md](../../../plugins/documentation/skills/docs-rules/references/release-coverage-map.md)

---

## Plugin: `documentation`

**13 skill(s):**

- [`slide-artifact-creating`](skills/slide-artifact-creating.md)
- [`use-case-curate-wiki`](skills/use-case-curate-wiki.md)
- [`decision-artifact-creating`](skills/decision-artifact-creating.md)
- [`docs-rules`](skills/docs-rules.md)
- [`handoff-giving`](skills/handoff-giving.md)
- [`librarian-builder-agent-soul`](skills/librarian-builder-agent-soul.md)
- [`librarian-reviewer-agent-soul`](skills/librarian-reviewer-agent-soul.md)
- [`rebuild-wiki`](skills/rebuild-wiki.md)
- [`use-case-docs-consistency-audit`](skills/use-case-docs-consistency-audit.md)
- [`use-case-write-docs`](skills/use-case-write-docs.md)
- [`use-case-write-support-articles`](skills/use-case-write-support-articles.md)
- [`wiki-rules`](skills/wiki-rules.md)
- [`team-message-writing`](skills/team-message-writing.md)
