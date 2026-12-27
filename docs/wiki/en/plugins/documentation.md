# documentation

## documentation

# documentation (1.0.0)

Documentation skills: docs governance, wiki rebuilds from raw sources, wiki guidelines.

Source: `./plugins/documentation`

## Skills (10)

- [`decision-artifact-creating`](skills/decision-artifact-creating.md) — Use when a triage, audit or plan collects decisions on an artifact page (decisions tab, options, notes), when asked to build, update or check one, or told to "check the decision artifact".
- [`docs-rules`](skills/docs-rules.md) — Use when auditing that every doc produced is saved in docs/raw_sources/ (committed) or .docs/ (gitignored working docs) as the source of truth, and that the use-case-curate-wiki process reads from raw_sources to keep the wiki updated.
- [`handoff-giving`](skills/handoff-giving.md) — Use when writing a handoff note for a human teammate taking over this work - TL;DR, what is done, risks, open items with owners, how to verify and gotchas, with secrets redacted.
- [`librarian-builder-agent-soul`](skills/librarian-builder-agent-soul.md) — Use when drafting docs, wiki pages and skill docs from raw sources
- [`librarian-reviewer-agent-soul`](skills/librarian-reviewer-agent-soul.md) — Use when auditing docs and wiki pages against docs governance
- [`slide-artifact-creating`](skills/slide-artifact-creating.md) — Use when asked to make a slide deck, presentation or handoff deck as a Claude artifact, or to restyle or extend one, so the design system is resolved before any colour or typeface is chosen.
- [`support-article-writing`](skills/support-article-writing.md) — Use when writing or revising one support-center article the inbox's AI agent can answer from, or mining resolved conversations for its content: evidence rules, ticket-versus-bug triage, article shape. Needs the `Support inbox` key.
- [`team-message-writing`](skills/team-message-writing.md) — Use when drafting a team-channel message or transactional email copy that introduces a sequence with a colon; writes drafts for user consent before sending.
- [`wiki-curating`](skills/wiki-curating.md) — Use when organising raw sources into a repo's LLM wiki pages or rebuilding them: structure, standards, build command and report format.
- [`wiki-rules`](skills/wiki-rules.md) — Use when writing or reviewing any wiki page: charts are the main way to explain concepts, words serve the chart, and every page follows the page-style reference.

## Commands (1)


## Agents (2)

- [`librarian-builder`](agents/librarian-builder.md) — Librarian builder agent: drafts docs, wiki pages and skill docs from raw sources, and hands the draft to the reviewer. Never audits its own output.
- [`librarian-reviewer`](agents/librarian-reviewer.md) — Librarian reviewer agent: audits docs and wiki pages against docs governance — raw_sources first, no duplication, accurate citation — and reports findings P0-P3. Never drafts its own docs.


---

## Plugin: `documentation`

**10 skill(s):**

- [`decision-artifact-creating`](skills/decision-artifact-creating.md)
- [`docs-rules`](skills/docs-rules.md)
- [`handoff-giving`](skills/handoff-giving.md)
- [`librarian-builder-agent-soul`](skills/librarian-builder-agent-soul.md)
- [`librarian-reviewer-agent-soul`](skills/librarian-reviewer-agent-soul.md)
- [`slide-artifact-creating`](skills/slide-artifact-creating.md)
- [`support-article-writing`](skills/support-article-writing.md)
- [`team-message-writing`](skills/team-message-writing.md)
- [`wiki-curating`](skills/wiki-curating.md)
- [`wiki-rules`](skills/wiki-rules.md)
