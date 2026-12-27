# DESIGN.md: the toolkit wiki

**The common design lives in `@leobo96/design-system/DESIGN.md`**, shared with
[the personal site](https://leobo96-github-io.vercel.app). Colours, type,
spacing, rules and components are defined there and are not repeated here.

This file only adds what is the wiki's own (`wiki/`).

## Extensions

| Utility (`wiki/src/styles.css`) | Use |
|---|---|
| `prose-doc` | Generated markdown |
| `prose-entries` | FAQ and troubleshooting: a hairline opens each entry |
| `grid-cols-label` | A category label beside its list |

## Layout rules

- Section must breathe: generous space between sections, and between a heading and its content; when in doubt, add space.
- Soft corners: every box, control and framed item has an 8px radius; no sharp corners. Hairline dividers stay straight.
- The wiki home is a landing page: a 760px column with a 180px rail on the
  right (no collapse toggle). Opening on the drafting field (title, italic lede,
  the two install commands, the install guide as a link), a `Slab` (the inverse
  of the page theme) with a description and the four steps of a request, then
  browse by job and the plugins by purpose.
- Two top-level places: the landing page and the docs (`/<lang>/docs/...`).
- Widths: up to 1023px a header with the name, theme, search, language and one
  menu button (below 390px theme and language move into the menu; the menu keeps
  every group and link). From 1024px the side rail. From 1280px the docs right
  column ("On this page", "Edit this page"); below it, a closed "On this page"
  row under the title.
- The docs sidebar lists every plugin, none expanded, and one link for all
  concepts. Paper throughout; dark appears only for code.
- No changelog page: its old URL redirects to the docs.
- The brand asterisk is magenta (the desaturated `vivid-once` in the dark
  theme); the home adds no second magenta rule.

## Cards

Long lists are card grids (two columns on a phone): a name, plus a tag only
where it says something. A section keeps a title and at most one short sentence.

- Card sizing is the shared `Card`'s: 12px padding on a phone, 16px from 641px,
  at least 64px high. Its flat variant (no border, fill or hover) is for
  supporting lists. Card grids stay two columns on a phone, with no exception
  in the wiki.
- A link card has a 1px `border-subtle` outline and no fill. A tile that is not
  a link has a flat `surface-card` fill and no border. 8px radius.
- Every skill, command, agent, plugin, concept and job card has a picture: an
  official logo (grayscale) or a Phosphor duotone icon (MIT), one per skill,
  declared in `wiki/content/icons.json`, `aria-hidden`. A missing one fails the
  build.
- The Skills page is split into **Use cases** (`use-case-*`, wider cards),
  **Skills** (grouped by plugin), **Rules** (`-rules`) and **Ports** (`-port`),
  with one jump link per type. Use cases, rules, ports and admin commands may
  skip the noun-verb-ing name; every other skill follows it.
- A command card shows its name and plugin only and opens its use case. A
  use-case page lists its short numbered steps.
- Presentation rules ("show, don't tell", diagrams first) apply to text pages too.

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
| Two-column name tiles on a phone | [GoPay help](https://mobbin.com/screens/36e0db54-ed62-4561-a3fe-2829fde4db6b), [Qantas help](https://mobbin.com/screens/4e657fc5-fdad-4895-8c37-ccb58c2105f8) (Mobbin) | Tile anatomy | Colour fills |
| Card grid on wide screens | [Midday apps](https://mobbin.com/screens/03313f42-04ef-4481-80db-96429e4a63c7), [Figma connectors](https://mobbin.com/screens/fec3834d-94e6-403e-9bb7-7fb9e1125ddb) (Mobbin) | Grid, one line per card | Buttons on cards |
| Menu button sheet | [Beli menu](https://mobbin.com/screens/85d854a7-ef37-4aca-9850-413f7959edde), [ChatGPT settings](https://mobbin.com/screens/296ac65c-067a-4f7c-87c5-baf37c447495) (Mobbin), [Notion mobile menu](https://refero.design/screens/eac689a9-d8c8-4374-b295-eb904a279a9e) (Refero) | One column of 44px rows, close button | Row icons, side drawer |
| Icon on a card | [xAI Build feature grid](https://x.ai/build) (Refero section 93e03048-cd90-4ad7-8304-4ea3c1820212) | Small monochrome icon with a short name | Its borderless three-column layout |
| Typed sections of cards | [Enode docs](https://refero.design/pages/a6941ca4-29a0-41d8-81ad-d7017e360055), [Base44 docs](https://refero.design/pages/8b84d47e-19a7-4fdc-90a1-4d4bb2d9ad52) (Refero) | Grouped headings | Imagery |
