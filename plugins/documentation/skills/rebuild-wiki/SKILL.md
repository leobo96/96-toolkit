---
name: rebuild-wiki
description: Use when rebuilding wiki pages from raw sources: reorganize raw source content into organized wiki pages with plugin navigation sections, keeping wiki structure (folders, index.html, JS assets).
user-invocable: false
capabilities:
  inputs:
  outputs:
    - name: result
      type: string
      description: Result of the skill execution
  preconditions:
  effects:
    - writes_file: true
      paths:
        - <skill-specific>
      reason: Skill description indicates writing or creating content
    - asks_user: false
      writes_outside: false
  eval:
    pass_criteria:
      - Skill completes without error
      - Output matches expected format
    timeout: 60
---


# Rebuild wiki

Il chart sotto spiega il flusso; le parole servono a spiegarlo.

```mermaid
flowchart TB
    subgraph Rebuild ["Rebuild wiki — chart prima, parole di supporto"]
        INV["1. Inventory<br/>tutti i .md e index.html"]:::step
        WRT["2. Rewrite<br/>chart prima, parole dopo"]:::step
        LNK["3. Links<br/>#/<path> route per pagina"]:::step
        TRN["4. Translations<br/>en/ copia speculare"]:::step
        BLD["5. Rebuild viewer<br/>index.html da disk"]:::step
        RPT["6. Report<br/>before/after per pagina"]:::step
    end

    INV --> WRT
    WRT --> LNK
    LNK --> TRN
    TRN --> BLD
    BLD --> RPT

    classDef step fill:#e3f2fd,stroke:#1565c0,stroke-width:2px
```

## Cosa fa

Raw sources in `docs/raw_sources/` are the source of content. Wiki pages organize that content — they do not mirror it exactly. Each wiki page takes raw source content and structures it with plugin navigation sections that list every skill in the relevant plugin(s), linked to their skill folders.

## Come è fatto

0. **Standards first.** Read the `wiki-guidelines` skill and the industry standards it holds. For a redesign or a new structure, refresh that reference first (explore industry standards, open every source you quote, date it), then prototype (`prototype-gate`), then build. Its build checklist is the acceptance for the result.
1. **Read raw sources.** Each wiki page maps to one or more files in `docs/raw_sources/`. Those files are the source of content.
2. **Organize.** Write each wiki page with:
   - A standfirst (one or two sentences under the title)
   - Content sections from raw sources (H2 headers per raw file)
   - A `## Plugin navigation` section at the end listing all skills from the page's plugin(s), linked to `skills/<name>/`
3. **Keep wiki structure.** Preserve the existing folder layout (`concepts/`, `domains/`, `infrastructure/`), language folders (`en/`, `it/`), root `index.html`, and JS assets. Do not delete or restructure them.
4. **Run the build script.** `python3 scripts/build-wiki-organized.py` regenerates both language wikis from the mapping in `PAGE_MAP`.
5. **Report.** Before/after per page: which sections changed, which pages added or removed.

## Never

- Mirror raw sources exactly — organize them instead
- Delete wiki structure (folders, index.html, JS assets)
- Add pages not in the original wiki structure unless requested
- Invent facts; every statement traces to a raw source
- Leave a page in one language; every page has its `en/` and `it/` copy

## Report

**Reports to:** the lead that dispatched. Mandatory, always: outcome first.

- **Outcome:** done, partial or blocked.
- **Pages:** every page written, per path.
- **Changed:** files produced or requested.
- **Checks:** wiki opens, plugin navigation sections present, links resolve.
- **Unverified:** assertions not traceable to raw sources, or `none`.
- **Outside requests:** `none`.
- **Open issues:** next page to review, or `none`.
