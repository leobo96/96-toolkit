# 96 Toolkit wiki (TanStack Start, static prerender)

The public reading/decision surface of 96 Toolkit: what to install, which
piece does the thing you need, how the system reasons. Each plugin is its own
docs area (Overview, Get started, Guides, Concepts, Reference, Agents) with an
on-this-page rail and prev/next links; the home page is browse-by-job.

## Routes and content

- `/{en,it}/` home (jobs), `/start/`, `/plugins/<id>/` (+ `get-started/`, `skills/<skill>/`),
  `/agents/`, `/concepts/`, `/skills/`, `/resources/{faq,troubleshooting,changelog}/`.
- `content/en/sections.json` declares sections, groups and jobs; a plugin missing
  from a group fails the build. `faq.md` and `troubleshooting.md` feed Resources.
- Data fields are derived by `scripts/generate.mjs` into `src/generated/*.json`.
- Tests: `npm test` (node tests incl. contrast, design tokens, arbitrary-value check).

## Styling

Tailwind v4 with the shared theme from `@leobo96/design-system` (git dependency
pinned to a version tag in `package.json`). Use theme utilities only; no
arbitrary values. To bump: change the tag, `npm install`, run `npm test`.
The dependency currently resolves via `file:../../design-system` until the repo is pushed.

This app is isolated: its own `package.json`/lockfile, no root
`package.json`, no workspace. The marketplace, `index.json` and the Python
scripts do not scan it. `docs/wiki/` (the old generated markdown + SPA
viewer) stays untouched until the new wiki is verified live; then it and
the two old Pages workflows retire together.

## Run

```
cd wiki
npm ci
npm run dev     # generate + vite dev
npm run build   # generate + vite build (prerender, failOnError)
npm run verify  # post-build checks over dist/client
```

`BASE_PATH=/96-toolkit/ npm run build` simulates a GitHub Pages project
site; default `/` is a custom domain or Vercel. The explicit prerender
page list (`src/generated/pages.json`) is base-relative, so a base path
produces the same file set, no duplicate root page (verified: 649 HTML
files with and without `BASE_PATH`).

## Data: derived, never copied

`scripts/generate.mjs` runs before every build and derives everything from
the registry:

- `.claude-plugin/marketplace.json` — plugins, `displayName`, version.
- `index.json` — skills, agents, aliases, module kinds.
- `plugins/**/SKILL.md` and `plugins/souls/agents/*.md` — frontmatter
  (invocable, argument, brief inputs, report outputs) and body.
- `docs/wiki/en/concepts/skills-by-intent.md` — intent phrases for search.
- `scripts/renames.tsv` — the old-name redirect map.

Curated judgement lives only in `content/` (4 concepts, Start en/it,
one-line plugin notes). Generated files (`src/generated/`,
`public/search-index.json`, `public/redirects.json`, `dist/`,
`node_modules/`) are gitignored; `vercel.json` is generated too but
committed, as the documented Vercel option.

### Public-skill rule

A skill is public iff its owning plugin is neither `souls` (composition
layers, read on the agent page) nor `admin` (owner-only). Alias/symlink
entries are not separate skills; the admin command aliases fall under the
admin exclusion. Arithmetic: **173 index rows − 20 souls − 24 admin = 129
public skills**, all names unique (the 5 duplicated names in `index.json`
all involve an admin row), so the flat alias `/skills/<skill>/` is
unambiguous. `scripts/verify.mjs` asserts this against the registry.

## Information architecture

Nav: `01 Plugins · 02 Skills · 03 Agents · 04 Concepts · 05 Start`, under
`/<lang>/` with identical slugs. Home is an annotated index of the 19
plugins (stable alphabetical numbering: qa is 15 and stays 15). Skill
pages are nested (`/en/plugins/qa/skills/sign-off/`) with a flat alias
redirect. Soul skills appear as sections of the agent page (the two
manager-entry template layers on the manager-entry page). `admin` is
visible in the index with an `owner — listed, not offered` note and no
install command. Search is client-side over the generated index
(19 plugins + 129 skills + 18 agents + 4 concepts), shortcut `/`, in the
header of every page. `domains/` and `infrastructure/` are merged per the
IA (guard hooks on the guard page, setup as Start, lint as an appendix of
Policy and mechanism, routing on the management page; the superseded and
internal pages are out). Concepts are the 4 living ones; routing is not a
fifth concept by default.

English is canonical and the default (`/` → `/en/`). Italian covers the
chrome, home and Start; names, commands and frontmatter descriptions stay
in English in both languages (product interface), and curated pages not
yet translated show English with a declared `not yet translated` note —
never a stale copy.

No piece is marked paid and no paid promise is made (decision A,
2026-12-17): the asterisk is only the family mark in `96 Toolkit*`, with
no footnote and no legend entry.

## Redirects from the old wiki

Old public URLs are hash-based (`/en/#/skills/leo-....md`): the fragment
never reaches a server, so no host can redirect them server-side. A
client shim on every page reads the hash, maps it through the generated
`redirects.json` (from `scripts/renames.tsv`, plus the IA section merges)
and `location.replace`s to the new path. Path-based old plugin ids
(`/en/plugins/qa/`) and flat skill aliases are static redirect
pages, so GitHub Pages works without server rules; `vercel.json` carries
the same redirects as host rules (168, far under the 2,048 limit).

## Deploy

GitHub Pages now (`.github/workflows/wiki-pages.yml`, prepared but gated:
it deploys on manual dispatch, or on push once the repository variable
`WIKI_PAGES_ENABLED` is `true` — flip it only after deleting the two old
Pages workflows, so deploys never compete). Vercel later if pieces ever
become real sales: Hobby is non-commercial only by its terms, so
the conforming tier is Pro; `vercel.json` here is ready (static output,
root directory = `wiki/`), no account or project exists yet.

## Open decisions (defaults adopted, all reversible)

1. Default language: English (adopted).
2. Italian coverage: chrome + home + Start, declared fallback elsewhere.
3. Paid pieces: none promised or marked (decision A, 2026-12-17).
4. `admin`: visible in the index, owner-only, no install command.
5. Plugin numbering: stable alphabetical by id.
6. Concepts: 4, routing excluded (explained on the management page).
