# Decision sheet layout (a plan artifact with a decisions tab)

The page is the plan and its decisions in one private artifact, in the repo's design system. For Plannix the source of truth is `DESIGN.md` § Documents (read it in full first) with § Colors, § Typography and § Components; the page declares those tokens once in `:root` and in the dark block. The older PRD artifact (`PRD Regala Roadmap Natale 2026`, slug `2da0c55d-4dfb-4e9a-a9d2-722e1cf7c7ac`) is a behaviour reference only (sub-tabs, hash routing-doing, snapshots); do not copy its colours or fonts.

## Page structure
1. Masthead: one `overline` eyebrow (12/16, uppercase at normal tracking, `ink-tertiary`), `h1` at `title-1` (32/36), a one-line subtitle, then the metadata list (Versione as `mono`, date, source issue, status) and the C / D / A legend once.
2. Sticky tab bar (`label`, active tab `signal-blue-hover` over a 2px underline, routed by hash): `Piano` (first and default), `Specifiche` (only with items), `Decisioni` (open-count `Tag` count), `Note`, `Versioni`. Below `xl` the section index is a row of links above the content; from `xl` a rail beside the 768 column.
2b. Lanes (only when the data has `groups`): a right sidebar from 1040px, a scrolling row above the title below it, headed by `groupsLabel`. One button per group with `decided/total` and a check mark when every card in it is decided; before the answers load it shows the total only. Choosing a lane keeps the tab. Every card is built once and filtered by lane, so unsaved drafts survive.
3. `Piano` (a PRD uses `prd-layout.md` instead): TL;DR as a Callout (`info-surface`, no border, 12px), then sections 48 apart: what was found, the ranked plan as a table in one card (ID column `mono`, header `label-sm` sentence case `ink-tertiary` over a `line-strong` rule, rows 40 high divided by `line`), what is still open (each open decision links to its card), issues created. Ids and links only; no customer data.
4. `Decisioni`: sub-tabs `Da decidere` and `Decise` with counts, a status line (role status) for the database, the cards, an empty state per sub-tab, «Copia risposte» as the fallback.
5. `Note`: a title, one line saying what it is for, one textarea (field preset), «Salva note» (primary), the saved line (`Salvata il …`) and an error line; document `notes/general` `{text, at}`. Build once; fill from the snapshot only when the field is not dirty or focused.
6. `Versioni`: table `Versione · Data · Modifiche`, newest first, the number in `mono`.

## Tokens (Plannix, from DESIGN.md)
Light: `page-ground` oklch(0.98 0.002 260), `paper` #fff, `surface-inset` = the page colour, `hairline` oklch(0.915 0.004 260), `line` rgb(44 46 50 / .1), `line-strong` / .17, `field` / .2, ink 900 oklch(0.215 0.035 263), ink-secondary oklch(0.366 0.035 263), ink-tertiary #495464, ink-muted #5d6879, `signal-blue` oklch(0.469 0.191 262.15), hover oklch(0.41 0.17 263), tint oklch(0.972 0.013 263), `info-tint` oklch(0.937 0.03 263), success #016f37 on #def4e3, warning #974c00 on #ffebdf, error #b72826. Dark (px-theme, one navy, hue 263): sidebar oklch(0.145 0.030 263), page 0.170 0.032, card 0.212 0.030, raised 0.254 0.028; ink 900 oklch(0.965 0.006 263); marks and links `mark` oklch(0.68 0.15 258); fills under white text #0373e2; focus ring oklch(0.74 0.13 263). Type: Inter (InterVariable) with the `cv01 cv02 cv03 cv04 cv09 ss03` features; Geist Mono 400 13/18 for ids and inline code only; weights 400, 500, 600; radii 8 (control), 12 (card), 6 (badge), full for pills. Support `prefers-color-scheme` and `prefers-reduced-motion`. Pillar colours never mean a status.

## Card (`article.dec#dec-<id>`)
- `header`: id in `mono`, title at `title-3`, a `tint` Tag pill (`Da decidere` warning tone, `Decisa` success tone), optional owner line.
- Context (`why`), the code today (`now`) and a proposal in an inset panel.
- `form`: one `fieldset`, a radio per option (title in `label`, «consigliata» Tag, one line in `caption`), note `textarea` (field preset), then «Salva decisione» (primary), «Riapri» (outline, hidden until decided), the saved line and an error line (`role=alert`).
- Build once. On each snapshot update: pill, `Riapri` visibility, saved text, form values (only when the form is not dirty), card visibility by the active sub-tab, the counts and the badge.

## Data
The page resolves the database with `openDb()` (hosted `claude.use("db")`, else the local server's shim, else `null`): the local twin is the shim shipped by the artifact-local-serving skill, inlined in the page. `db.doc("<collection>/<id>").set({choice, note, at})`; reopen with `set({..., reopened: true})`. Decided means a `choice` and `reopened !== true`. Read with `onSnapshot`, show «Caricamento lento» after 10 s, never seed data.
