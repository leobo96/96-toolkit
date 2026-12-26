# Scorecard artifact: port and adapters

The scorecard (the "E2E Spec Audit" page) is one port, `ScorecardPublisher`, with two adapters. The skill never writes the page by hand: it builds rows once, then hands them to the adapter that fits the model.

## The port

Input: the rows `{t, n, s, j, sc, w, c, x, k, m, g}` (test title, count, spec key, journey, score, goal, criteria, evidence, C4 sites, max, group `core|extra|other`), the context map (`contexts.json`), the notes the user allows, and the page title. Output: a URL or a file path. Contract:
- Rebuilding is idempotent: the same rows give the same page.
- A row never scored shows its max with `†`, never a dash.
- No dated notes are added unless the user asks (they asked to keep the page clean on 15 Dec 2026).
- Group counts on the three tabs come from the rows, never typed.

## Adapter 1: html file (default, always available)

- If the page file does not exist, create it: `<repo>/.claude/worktrees/.logs/scorecard/index.html` (durable, not the scratchpad). It is one self-contained file: the page code plus `const DATA = {core:[...], extra:[...], other:[...]}`.
- If it exists, replace only the `DATA` line and the group counts; keep the page code.
- Open it for a check with a local file URL; never send its data anywhere.

## Adapter 2: Claude artifact (only when the session model is Claude)

- Detect: the artifact tools exist (the `claude-artifacts` server tools) and the model is Claude. Otherwise stop at adapter 1.
- Existing artifact (slug known, e.g. `20d08609-2cfc-4661-b05f-d9a19e7ab9e4`): `get_artifact`, then publish the html of adapter 1 with `publish_version` (`base_version` = live version, `shared_live` = its `read` value, `artifact_title` when shared). A page over 1 MB cannot be read back by `read_artifact` in one call: publish from the file, do not patch.
- No artifact yet: `guide` (intent `other`), then create with `publish_version` (no slug), private to the user.
- Read the page back with `get_artifact` for the new version id and report the URL.

## What the user decides

Sharing the artifact, and anything that goes on the page besides rows and counts.

## Page design and the decisions tab (required)

- **Look: the PRD artifact `claude.ai/artifact/6dnvcnDLTMYQKhJAThdJEw` for the structure, DESIGN.md for every value; where they differ, DESIGN.md wins.** DESIGN.md § Page patterns › Documents is the spec: `page-ground` and `paper` cards (1px `line`, 12px), Inter only (title-1 32/36, body 14/20, tag 12/16/500), one `overline` eyebrow in `ink-tertiary` (never the accent), tabs in `label` with the active one in `signal-blue-hover` over a 2px underline, tables with a sentence-case `ink-tertiary` header over a `line-strong` rule and 40px rows, status tags in success/warning/info tints, one filled 36px button per card, Geist Mono (the only mono) just for IDs, paths and keys, never counts or scores, dark theme from § Dark theme. No JetBrains Mono, no accent-coloured eyebrow, no shadows. The generator `build.py` in the scorecard folder holds the token block.

- **Follow the repo's DESIGN.md.** Read it before building the page and take its tokens: ground `page-ground`, cards `paper` with a `hairline` border and 12px radius, controls 36px high with 8px radius and a `field` border, one accent (`signal-blue`) for the active tab, focus ring and the Recommended tag, Inter at weights 400, 500 and 600 only, page title `title-page` (24/28, 600), table header on `surface-group`, rows 40px with a `line-subtle` divider, figures tabular and right-aligned. No serif, no gradients, no shadows. Where the repo has no DESIGN.md, use plain neutral styling.
- **First tab is "Decisions".** One card per decision the user must make to unblock the work, from `decisions.json` next to the generator: `id`, `title`, `blocks` (what it holds up), `context` (two or three sentences), 2 to 4 `options` (`label`, `why`, `rec`: the recommended one first). Answers are stored in the artifact database (declare `db:{}` first, then publish the code): one document per decision at `answers/<id>` with `choice`, `note`, `at`, saved on click or note change, never on load, never seeded. A card with no document is undecided. Before acting, read them with `db_list` on `answers` (not the page text). Remove a card once decided; rebuild the list from the open points at the end of every pass.
- Tab names are hash routes (`#decisions`, `#core`, `#extra`, `#other`). No notes, no history on the page.

## Columns (required, Leo 16 Dec)

The first three columns of every test table, in this order, right-aligned: **Score** (the last rescore; unscored rows show –), **Max score** (10, or the score itself when the row's class is CEILING or PRODUCT; unscored rows show 10†), **Provisional score** (score +1, capped at the max, with `*` when the spec was edited with source evidence and is in `FIXED`; unscored rows show 10†). Then Test, Spec, Journey, Context, Group reason. Scores follow a test through renames and moves: match rescore rows to tests within the same journey and spec basename by title similarity (one to one, at least 0.55), never by exact title alone: exact matching kept only 122 of 1,222 rows after the tests were reworded. A test with no match counts 10 ("not flagged").

## Table behaviour (required)

Score cells are badges: green at 10, warning at 8 and 9, error at 7 or less, grey for unscored (–, 10†). Every column header is a button that sorts the table (click again to reverse, `aria-sort` set, unscored rows always last, ties keep spec and line order); sorting applies to the filtered rows of the active tab.


## Decisions tab: only open decisions are in view

The Decisions tab lists the open decisions first, as full cards. Every decided card (a stored `answers/<id>` document) goes into one collapsed `<details>` section titled `Decided (N)` below them, so the owner sees only what still needs an answer. With no open card the tab says "Nothing waiting on you." The section keeps its open or closed state across re-renders, and saving a card leaves it in place until the tab is next drawn.
