# documentation (1.0.0)

Documentation skills: docs governance, wiki rebuilds from raw sources, wiki guidelines.

Source: `./plugins/documentation`

## Skills (11)

- [`create-slides-artifact`](skills/create-slides-artifact/) — Use when asked to make a slide deck, presentation or handoff deck as a Claude artifact, or to restyle or extend one, so the design system is resolved before any colour or typeface is chosen.
- [`curate-wiki`](skills/curate-wiki/) — Use when asked to curate or refresh a repo's LLM wiki from its raw sources.
- [`decision-artifact`](skills/decision-artifact/) — Use when the user's decisions from a triage, audit or plan are collected on an artifact page (a decision sheet with options and notes), when asked to build, update or check one, or when told to "check the decision artifact" before acting.
- [`docs-governance`](skills/docs-governance/) — Use when auditing that every doc produced is saved in docs/raw_sources/ (committed) or .docs/ (gitignored working docs) as the source of truth, and that the curate-wiki process reads from raw_sources to keep the wiki updated.
- [`handoff`](skills/handoff/) — Use when writing a handoff note for a human teammate taking over this work - TL;DR, what is done, risks, open items with owners, how to verify and gotchas, with secrets redacted.
- [`rebuild-wiki`](skills/rebuild-wiki/) — Use when rebuilding wiki pages from raw sources: reorganize raw source content into organized wiki pages with plugin navigation sections, keeping wiki structure (folders, index.html, JS assets).
- [`use-case-docs-consistency-audit`](skills/use-case-docs-consistency-audit/) — Use when the person asks to audit docs for stale, conflicting, or duplicated content, or to check that docs and code agree; request type = docs consistency audit.
- [`use-case-write-docs`](skills/use-case-write-docs/) — Use when the person asks to write documentation for a change, decision, or feature, saved as source of truth; request type = write docs.
- [`use-case-write-support-articles`](skills/use-case-write-support-articles/) — Use when writing or revising support-center articles so the inbox's AI agent can auto-answer recurring tickets, or when mining resolved conversations for that content. Evidence-based authoring and ticket-versus-bug triage; needs the `Support inbox` key.
- [`wiki-guidelines`](skills/wiki-guidelines/) — Use when writing or reviewing any wiki page: charts are the main way to explain concepts, words serve the chart, and every page follows the page-style reference.
- [`write-team-messages`](skills/write-team-messages/) — Use when drafting a team-channel message or transactional email copy that introduces a sequence with a colon; writes drafts for user consent before sending.

## Commands (1)

- [`curate-wiki`](commands/curate-wiki/) — Use when asked to curate or refresh a repo's LLM wiki from its raw sources — alias for the `curate-wiki` skill; see that skill for full rules, steps and output.
