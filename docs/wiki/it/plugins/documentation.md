# documentation

## documentation

# documentation (1.0.0)

Documentation skills: docs governance, wiki rebuilds from raw sources, wiki guidelines.

Source: `./plugins/documentation`

## Skills (13)

- [`slide-artifact-creating`](skills/slide-artifact-creating.md) — Use when asked to make a slide deck, presentation or handoff deck as a Claude artifact, or to restyle or extend one, so the design system is resolved before any colour or typeface is chosen.
- [`use-case-curate-wiki`](skills/use-case-curate-wiki.md) — Use when asked to curate or refresh a repo's LLM wiki from its raw sources.
- [`decision-artifact-creating`](skills/decision-artifact-creating.md) — Use when the user's decisions from a triage, audit or plan are collected on an artifact page (a decision sheet with options and notes), when asked to build, update or check one, or when told to "check the decision artifact" before acting.
- [`docs-rules`](skills/docs-rules.md) — Use when auditing that every doc produced is saved in docs/raw_sources/ (committed) or .docs/ (gitignored working docs) as the source of truth, and that the curate-wiki process reads from raw_sources to keep the wiki updated.
- [`handoff-giving`](skills/handoff-giving.md) — Use when writing a handoff note for a human teammate taking over this work - TL;DR, what is done, risks, open items with owners, how to verify and gotchas, with secrets redacted.
- [`librarian-builder-agent-soul`](skills/librarian-builder-agent-soul.md) — Use when drafting docs, wiki pages and skill docs from raw sources
- [`librarian-reviewer-agent-soul`](skills/librarian-reviewer-agent-soul.md) — Use when auditing docs and wiki pages against docs governance
- [`rebuild-wiki`](skills/rebuild-wiki.md) — Use when rebuilding wiki pages from raw sources: reorganize raw source content into organized wiki pages with plugin navigation sections, keeping wiki structure (folders, index.html, JS assets).
- [`use-case-docs-consistency-audit`](skills/use-case-docs-consistency-audit.md) — Use when the person asks to audit docs for stale, conflicting, or duplicated content, or to check that docs and code agree; request type = docs consistency audit.
- [`use-case-write-docs`](skills/use-case-write-docs.md) — Use when the person asks to write documentation for a change, decision, or feature, saved as source of truth; request type = write docs.
- [`use-case-write-support-articles`](skills/use-case-write-support-articles.md) — Use when writing or revising support-center articles so the inbox's AI agent can auto-answer recurring tickets, or when mining resolved conversations for that content. Evidence-based authoring and ticket-versus-bug triage; needs the `Support inbox` key.
- [`wiki-rules`](skills/wiki-rules.md) — Use when writing or reviewing any wiki page: charts are the main way to explain concepts, words serve the chart, and every page follows the page-style reference.
- [`team-message-writing`](skills/team-message-writing.md) — Use when drafting a team-channel message or transactional email copy that introduces a sequence with a colon; writes drafts for user consent before sending.

## Commands (1)

- [`curate-wiki`](../../../plugins/documentation/commands/curate-wiki/) — Use when asked to curate or refresh a repo's LLM wiki from its raw sources — alias for the `curate-wiki` skill; see that skill for full rules, steps and output.

## Agents (2)

- [`librarian-builder`](agents/librarian-builder.md) — Librarian builder agent: drafts docs, wiki pages and skill docs from raw sources, and hands the draft to the reviewer. Never audits its own output.
- [`librarian-reviewer`](agents/librarian-reviewer.md) — Librarian reviewer agent: audits docs and wiki pages against docs governance — raw_sources first, no duplication, accurate citation — and reports findings P0-P3. Never drafts its own docs.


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
