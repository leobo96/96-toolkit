---
name: leo-agentic-librarian-rebuild-wiki
description: Use when rebuilding the entire wiki from scratch: rewrite every page from raw sources and agent files, then rebuild the viewer index.html so the wiki opens from disk.
disable-model-invocation: true
---

# Rebuild wiki

Rebuild the curated knowledge wiki from scratch. Every page is reviewed, rewritten where stale or missing, and the viewer index is regenerated so the whole wiki opens from `file://`. This is not a single-page curation: it rewrites all pages, in each language folder, then rebuilds once.

## Scope

Rebuild the whole wiki directory: all concept, domain and infrastructure pages, in both language folders (default + `en/`), plus the root `README.md` and `index.html`. No page is skipped.

## Process

1. **Inventory.** List every `.md` under the wiki directory and every `index.html`. Read the current page, the raw sources it derives from (`docs/raw_sources/`), and the owning skill or agent file.
2. **Rewrite.** For each page, write a fresh article that states what the domain does, how it is built, its flows, and where its code lives. Use a Mermaid diagram where a flow or structure is clearer shown than listed. Keep the standfirst (one or two sentences under the title, no label), sentence case, code font only for literals.
3. **Links.** Every relative `.md` link becomes a `#/<path>` route resolved from the page's own folder. Keep index-file pointers to one line each.
4. **Translations.** Rewrite the English copy in `en/` mirroring the default language pages, with the same folder tree and index file.
5. **Rebuild viewer.** Run `scripts/leo-build-wiki-viewer.py` on the wiki directory with the wiki language, embedding every `.md` page as JSON so `index.html` opens from disk. Never hand-edit the generated `index.html`.
6. **Report.** Before and after summary per page: which sections changed, which pages were added or removed.

## Never

- Never skip a page because it looks unchanged; review all pages systematically.
- Never hand-edit `index.html`; change the template or re-run the build script.
- Never invent facts; every claim traces to a raw or external source.
- Never leave a page in only one language; every page has its translated copy.

## Report

**Reports to:** the lead that dispatched you. Mandatory, always: outcome first.

- **Outcome:** done, partial or blocked.
- **Pages:** every page rewritten, by path.
- **Changed:** files produced or requested.
- **Checks:** viewer rebuilt, every page opens, links resolve.
- **Unverified:** claims not traceable to raw or external sources, or `none`.
- **Outside requests:** `none`.
- **Open needs:** next page to review, or `none`.
