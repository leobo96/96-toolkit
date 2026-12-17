# documentation (0.1.0)

Librarian skills catalogue: docs governance, curate-wiki, wiki guidelines.

Source: `./plugins/documentation`

## Skills (6)

- [`create-slides-artifact`](skills/create-slides-artifact/) — Use when asked to make a slide deck, presentation or handoff deck as a Claude artifact, or to restyle or extend one, so the design system is resolved before any colour or typeface is chosen.
- [`curate-wiki`](skills/curate-wiki/) — Use when asked to curate or refresh a repo's LLM wiki from its raw sources.
- [`decision-artifact`](skills/decision-artifact/) — Use when the user's decisions from a triage, audit or plan are collected on an artifact page (a decision sheet with options and notes), when asked to build, update or check one, or when told to "check the decision artifact" before acting.
- [`docs-governance`](skills/docs-governance/) — Use when auditing that every doc produced is saved in docs/raw_sources/ (committed) or .docs/ (gitignored working docs) as the source of truth, and that the curate-wiki process reads from raw_sources to keep the wiki updated.
- [`rebuild-wiki`](skills/rebuild-wiki/) — Use when rebuilding wiki pages from raw sources: reorganize raw source content into organized wiki pages with plugin navigation sections, keeping wiki structure (folders, index.html, JS assets).
- [`wiki-guidelines`](skills/wiki-guidelines/) — Use when writing or reviewing any wiki page: charts are the main way to explain concepts, words serve the chart, and every page follows the page-style reference.

## Commands (1)

- [`curate-wiki`](commands/curate-wiki/) — Use when asked to curate or refresh a repo's LLM wiki from its raw sources — alias for the `curate-wiki` skill; see that skill for full rules, steps and output.
