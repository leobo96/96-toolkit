# Docs, wiki and shared skills

Three plugins every role leans on: the constitution holds the always-on behavior rules and the repo vocabulary, soft skills hold everyday helpers, and the librarian keeps the docs and this wiki.

## What it does

Some knowledge is not a role. How an agent should behave (ask before costly work, keep replies short, reflect at the end) applies to everyone. So do the repo's vocabulary, the feature map that tells an agent where things live, and the docs that explain the repo to people. These plugins hold that shared layer. Nothing depends on the librarian; it only reads.

## How it is built

The constitution, leo-shared, has four skills. The agent behavior rules cover ambiguity, chat replies, helper agents, cost, scheduled work, and when to add a rule. Repo concepts is the vocabulary described in [Repo vocabulary](../concepts/repo-vocabulary.md). Engineer roles explains product and platform engineers, and the superpowers stand-ins cover for that plugin when it is absent.

Soft skills, leo-shared, has seven. Every plugin also carries a generated skill that lists its dependencies, which these counts leave out. The feature map skill maintains `FEATURE_MAP.md` at the repo root, listing each feature's routes, modules, data, specs and terms. The rest are handoff, what's next, slide decks, dev servers, team messages and how to impersonate a role instead of spawning it.

The librarian, `leo-agentic-librarian`, has two skills and two agents (builder and reviewer), and they decide where every document lives:

```mermaid
flowchart TD
    produced[("Any document")]:::produced
    raw[("docs/raw_sources<br/>committed, append-only")]:::raw
    work[(".docs<br/>gitignored drafts")]:::work
    wiki[("docs/wiki<br/>curated pages")]:::wiki
    viewer[("docs/wiki/index.html")]:::viewer

    produced --> raw
    produced -.->|in progress| work
    raw -->|curated, with approval| wiki
    wiki --> viewer

    classDef produced fill:#fff3e0,stroke:#ef6c00,stroke-width:2px
    classDef raw fill:#e3f2fd,stroke:#1565c0,stroke-width:2px
    classDef work fill:#ffebee,stroke:#c62828,stroke-width:2px
    classDef wiki fill:#e8f5e9,stroke:#2e7d32,stroke-width:2px
    classDef viewer fill:#f3e5f5,stroke:#7b1fa2,stroke-width:2px
```

Docs governance puts every document in `docs/raw_sources/`, which is committed, or `.docs/`, which holds work in progress and is ignored by git. It also checks whether a raw source changed after the wiki page built from it, by commit order. Curate wiki reads the raw sources and the skills, proposes page changes, writes only after approval, and rebuilds the viewer with every page embedded so it opens from disk.

The librarian builder (`leo-agentic-librarian-builder`) drafts documents from raw sources; the librarian reviewer (`leo-agentic-librarian-reviewer`) audits them against governance rules. Neither grades its own work.

## Flows

### Curating the wiki

1. Pick a page, then gather its raw sources and skills.
2. Compare them with the page and propose the changes.
3. After approval, write the page and rebuild `index.html`.

## Where the code lives

- `plugins/leo-agentic-librarian/agents/`: librarian builder and reviewer
- `plugins/leo-agentic-librarian/skills/`: wiki curation and docs governance skills
- `plugins/leo-agentic-librarian/skills/leo-agentic-librarian-curate-wiki/scripts/leo-build-wiki-viewer.py`: the viewer build
- `FEATURE_MAP.md`, `docs/raw_sources/` and `docs/wiki/`: what they maintain
