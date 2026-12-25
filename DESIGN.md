# DESIGN.md: the toolkit wiki

**The common design lives in `@leobo96/design-system/DESIGN.md`**, shared with
[the personal site](https://leobo96-github-io.vercel.app). Colours, type,
spacing, rules and components are defined there and are not repeated here.

This file only adds what is the wiki's own (`wiki/`).

## Extensions

| Token or utility | Value | Use |
|---|---|---|
| `--size-sidebar-width` | 4 × `space-64` | Docs sidebar |
| `--size-toc-width` | 3 × `space-64` | "On this page" column |
| `--size-header-height` | `space-56` | Sticky header and anchor offset |
| `--size-page-width` | 18 × `space-64` | Page frame |
| `prose-doc` | `wiki/src/styles.css` | Generated markdown |

## Layout rules

- The dark chapter heading uses `type-statement` (40-72px), above the section heading step: it opens a chapter, not a section.
- Section must breathe: generous space between sections, and between a heading and its content; when in doubt, add space.
- Soft corners: every box, control and framed item has an 8px radius; no sharp corners. Hairline dividers stay straight.
- The home is a landing page: an opening on the drafting field (title, italic
  lede, the two install commands), a `Slab` with the four steps of a request and
  one feature built this way (a Plannix feature, no link: private repo) in a framed panel, then paper with browse by
  job and the plugin index.
- Two top-level places: the landing page and the docs (`/<lang>/docs/...`). The
  header is the name (home), "Docs", search, theme and language; no section
  navbar.
- Every docs page has three columns: the same sidebar everywhere (only the
  current plugin is expanded), the article, and a right column that is always
  reserved, with "On this page" and "Edit this page". Paper throughout; dark
  appears only for code.
- The brand asterisk is magenta; the home adds no second magenta rule.

## References

Checked in Mobbin and Refero before design (23 Dec 2026).

| Decision | Reference | Taken | Left |
|---|---|---|---|
| Drafting field, corner loops, serif statement with italic aside, dark chapter | [Hex](https://refero.design/styles/52c362f0-33ce-4035-9d2d-202c7fab95ae) (Refero) | Composition and marks | Its palette and fonts: Marginalia colours and Newsreader stay |
| Numbered columns over one real session | [Firecrawl](https://mobbin.com/sites/sections/53e926f9-d160-43c8-8641-9b7de2c73581) (Mobbin) | Structure | Brand, commands |
| Docs sidebar fill and coloured page label | [Dub docs](https://refero.design/pages/00923352-7622-485d-a688-85c1c9a12513) (Refero) | Hierarchy | Gradient, hero image |
| Search results with location and excerpt | [Appwrite search](https://refero.design/pages/86bdb9ce-2763-4219-ad9f-1e82aa925ee9) (Refero) | Row anatomy | Header |
| Search-first and serif-accent docs, considered and not used | [Slack help](https://mobbin.com/sites/sections/1efe57f2-768d-4d54-9f83-cf3606d30555), [ReadMe](https://mobbin.com/sites/sections/6f579ab9-de76-40fe-aac5-06d5891ba595) (Mobbin) | none | all |
| Docs shell: persistent grouped sidebar, centred article, right rail with page tools | [Cursor](https://refero.design/pages/134dcccc-fcc7-4511-b832-acdfe484b91a), [Factory](https://refero.design/pages/454fe1f9-6fde-4bc7-a0d1-da61ad7553fe), [Cofounder](https://refero.design/pages/f874fba2-9681-444d-89a3-d6869fde43d6) (Refero); Mobbin returned app screens only, none used | Three columns, groups always open | Top tabs, Ask AI, brand |
| Plugin list: category label beside a two-column list | [Webflow](https://mobbin.com/sites/sections/6dd0bd4d-d294-475c-b51c-68061435aadf) (Mobbin) | Structure | Type, colour |
| Compact two-line search rows; full screen with Close on a phone | [Ferndesk](https://mobbin.com/screens/59f05a71-36d4-4f70-b956-cd5bc8d0f98d) (Mobbin) | Row anatomy | Chrome |
