---
name: curate-wiki
description: Use when asked to curate or refresh a repo's LLM wiki from its raw sources.
user-invocable: false
capabilities:
  inputs:
  outputs:
    - name: result
      type: string
      description: Result of the skill execution
  preconditions:
  effects:
    - asks_user: false
      writes_outside: false
  eval:
    pass_criteria:
      - Skill completes without error
      - Output matches expected format
    timeout: 60
---

# Curate wiki

Curates the wiki from raw sources. The wiki is curated from `docs/raw_sources/` — each raw markdown file is organized into an organized wiki page with plugin navigation sections listing every skill in the relevant plugin(s), linked to their skill folders.

## How it works

1. Read each raw source file in `docs/raw_sources/`.
2. Organize into wiki pages under `docs/wiki/<lang>/` with sections and plugin navigation.
3. Each plugin navigation section lists all skills from that plugin, linked to `skills/<name>/`.
4. Preserve wiki structure: folders, `index.html`, JS assets, both `en/` and `it/` languages.
5. Judge the result against the industry standards held by the `wiki-guidelines` skill: its review checklist and P0-P3 severities apply to every curated page and to the wiki's structure.

## Never

- Mirror raw sources exactly — organize them instead
- Delete wiki structure
- Invent facts; every statement traces to a raw source
