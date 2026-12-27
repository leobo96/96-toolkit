---
name: wiki-curating
description: "Use when organising raw sources into a repo's LLM wiki pages or rebuilding them: structure, standards, build command and report format."
user-invocable: false
---

# Wiki curating

Asked to do the whole job (not loaded only for its rules): run `../../workflows/use-case-curate-wiki.yml` (from this skill's folder) in `depends_on` order; a step naming this skill means these rules.

Curates the wiki from raw sources. The wiki is curated from `docs/raw_sources/` — each raw markdown file is organized into an organized wiki page with plugin navigation sections listing every skill in the relevant plugin(s), linked to their skill folders.

## How it works

1. Read each raw source file in `docs/raw_sources/`.
2. Organize into wiki pages under `docs/wiki/<lang>/` with sections and plugin navigation.
3. Each plugin navigation section lists all skills from that plugin, linked to `skills/<name>/`.
4. Preserve wiki structure: folders, both `en/` and `it/` languages, and a viewer (`index.html`, JS assets) where the repo has one.
5. Judge the result against the industry standards held by the `wiki-rules` skill: its review checklist and P0-P3 severities apply to every curated page and to the wiki's structure.

## Rebuild wiki

Raw sources in `docs/raw_sources/` are the source of content. Wiki pages organize that content — they do not mirror it exactly. Each wiki page takes raw source content and structures it with plugin navigation sections that list every skill in the relevant plugin(s), linked to their skill folders.

0. **Standards first.** Read the `wiki-rules` skill and the industry standards it holds. For a rebuild or a new structure, refresh that reference first (explore industry standards, open every source you quote, date it), then prototype (`prototype-gate`), then build. Its build checklist is the acceptance for the result.

1. **Read raw sources.** Each wiki page maps to one or more files in `docs/raw_sources/`. Those files are the source of content.

2. **Organize.** Write each wiki page with:
   - A standfirst (one or two sentences under the title)
   - Content sections from raw sources (H2 headers per raw file)
   - A `## Plugin navigation` section at the end listing all skills from the page's plugin(s), linked to `skills/<name>/`

3. **Keep wiki structure.** Preserve the existing folder layout (`concepts/`, `domains/`, `infrastructure/`), language folders (`en/`, `it/`), and the viewer files where the repo has one. Do not delete or restructure them.

4. **Run the build script.** `python3 scripts/build-wiki-organized.py` regenerates both language wikis from the mapping in `PAGE_MAP`.

5. **Report.** Before/after per page: which sections changed, which pages added or removed.

## Never

- Mirror raw sources exactly — organize them instead
- Delete wiki structure
- Invent facts; every statement traces to a raw source
- Leave a page in one language; every page has its `en/` and `it/` copy
