# 96 Toolkit wiki (TanStack Start, static prerender)

The public reading/decision surface of 96 Toolkit: what to install, which
piece does the thing you need, how the system reasons. Marginalia level 2
(dev dosage): mono carries indices, commands and metadata; Newsreader
(self-hosted in `public/fonts/`, no CDN) appears only in product names; one
vivid per surface, the magenta asterisk (`#B03A78` on Carta `#F7F3EE`,
`#D65A9E` on Carbone `#2D292E` in dark mode). No turquoise, no mascots, no
gradients.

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

- `.claude-plugin/marketplace.json` — plugins, `displayName`, version, the
  future `paid` flag (a marketplace datum; the wiki only renders it as an
  asterisk).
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
visible in the index with an `owner` note and no install command,
distinct from paid. Search is client-side over the generated index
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

No piece is marked paid: none is declared in the marketplace yet. The
footnote `* some pieces are paid` and the legend specimen are present as
grammar; when a plugin declares `"paid": true` in `marketplace.json`, the
asterisk appears after its name in the index and on its page.

## Redirects from the old wiki

Old public URLs are hash-based (`/en/#/skills/leo-....md`): the fragment
never reaches a server, so no host can redirect them server-side. A
client shim on every page reads the hash, maps it through the generated
`redirects.json` (from `scripts/renames.tsv`, plus the IA section merges)
and `location.replace`s to the new path. Path-based old plugin ids
(`/en/plugins/leo-domain-qa/`) and flat skill aliases are static redirect
pages, so GitHub Pages works without server rules; `vercel.json` carries
the same redirects as host rules (168, far under the 2,048 limit).

## Deploy

GitHub Pages now (`.github/workflows/wiki-pages.yml`, prepared but gated:
it deploys on manual dispatch, or on push once the repository variable
`WIKI_PAGES_ENABLED` is `true` — flip it only after deleting the two old
Pages workflows, so deploys never compete). Vercel later if the paid
pieces become real sales: Hobby is non-commercial only by its terms, so
the conforming tier is Pro; `vercel.json` here is ready (static output,
root directory = `wiki/`), no account or project exists yet.

## Open decisions (defaults adopted, all reversible)

1. Default language: English (adopted).
2. Italian coverage: chrome + home + Start, declared fallback elsewhere.
3. Which pieces are paid: none marked until declared in the marketplace.
4. `admin`: visible in the index, owner-only, no install command.
5. Plugin numbering: stable alphabetical by id.
6. Concepts: 4, routing excluded (explained on the management page).
