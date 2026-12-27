# 96 Toolkit wiki (TanStack Start, static prerender)

The public reading/decision surface of 96 Toolkit: what to install, which
piece does the thing you need, how the system reasons. One docs sidebar lists
every plugin, with an on-this-page column. Two top-level places: the home page
(a landing: install commands, the four steps of a request, browse-by-job and the
plugins by purpose) and the docs.

## Routes and content

- `/{en,it}/` home; `/{en,it}/docs/` start page, and under it `plugins/<id>/`
  (+ `get-started/`, `skills/<skill>/`), `agents/`, `concepts/`, `skills/`,
  `commands/`, `resources/{faq,troubleshooting}/`.
- `content/icons.json` gives every skill, command, agent, plugin, concept and
  job its icon (Phosphor duotone or a file in `content/logos/`); the generator
  builds the sprite `public/icons.svg` and fails on a missing one.
- `content/en/sections.json` declares sections, groups and jobs; a plugin missing
  from a group fails the build. `faq.md` and `troubleshooting.md` feed Resources.
- Data fields are derived by `scripts/generate.mjs` into `src/generated/*.json`.
- Tests: `npm test` (node tests incl. contrast, design tokens, arbitrary-value check).

## Styling

Tailwind v4 with the shared theme from `@leobo96/design-system` (git dependency
pinned to a commit in `package.json`). Use theme utilities only; no
arbitrary values. To bump: change the commit, `pnpm install`, run `npm test`.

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

The header holds the wordmark, Docs, search, theme and language. Skill pages
are nested (`/en/docs/plugins/qa/skills/sign-off/`) with a flat alias redirect.
Search is client-side over the generated
index, shortcut `/`.

English is canonical and the default (`/` → `/en/`). Italian covers the
chrome, home and Start; names, commands and frontmatter descriptions stay
in English in both languages (product interface), and curated pages not
yet translated show English with a declared `not yet translated` note —
never a stale copy.

No piece is marked paid and no paid promise is made (decision A,
2026-12-17): the asterisk is only the family mark in `96 Toolkit*`, with
no footnote and no legend entry.

## Redirects

Old public URLs are hash-based (`/en/#/skills/leo-....md`): the fragment never
reaches a server, so a client shim on every page maps it through the generated
`redirects.json`. Addresses from before `docs/`, renamed plugins and the flat
skill aliases are host rules in the generated `vercel.json`
(`tests/redirects.test.mjs`); hosts without rules serve `404.html`, which
redirects the pre-`docs/` paths.

## Deploy

Vercel, from `vercel.json` (root directory `wiki/`, static output). `BASE_PATH`
builds a copy under a sub-path.

## Open decisions (defaults adopted, all reversible)

1. Default language: English (adopted).
2. Italian coverage: chrome + home + Start, declared fallback elsewhere.
3. Paid pieces: none promised or marked (decision A, 2026-12-17).
4. `admin`: visible in the index, owner-only, no install command.
5. Plugin numbering: stable alphabetical by id.
6. Concepts: 4, routing-doing excluded (explained on the management page).
