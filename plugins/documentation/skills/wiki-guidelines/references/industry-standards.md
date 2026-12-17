# Wiki and docs-site industry standards

State of the standards as explored on 2026-12-17. Builders read it before structuring a wiki; reviewers judge against it. Refresh it (see the last section) before a redesign or when it is older than six months.

Confidence: **verified** means the source page or config was read in full for this note. **Reported** means taken from a search summary, the page not opened: treat as a lead, not a fact, and open the source before quoting a number.

## 1. One type per page

Every page is exactly one of four kinds, never a mix (Diátaxis, verified from diataxis.fr/start-here):

| Type | Informs | Serves | Must not contain |
|---|---|---|---|
| Tutorial | action | learning | long digressions; link to depth |
| How-to guide | action | work | lessons; it is for a competent reader |
| Reference | cognition | work | instructions or opinion; neutral facts |
| Explanation (concept) | cognition | learning | steps |

Classify a page with two questions: does it inform action or cognition, and does it serve study or work. A page that fails both clean answers is two pages.

Cloudflare's content-type list (verified) names the working set a product site needs: Overview and Get started (required for every product), Concept, How to, Tutorial, Reference, Configuration, FAQ, Troubleshooting, Navigation page and Changelog.

## 2. Fixed core sections, grown around, never renamed

Cloudflare's information-architecture rule (verified): every product uses the same core sections in the same order, so readers predict where things are. Overview at the root, Get started next, then Concepts, Guides, Tutorials, Examples, Reference, API, Platform (limits, changelog), Glossary. "Keep the core the same, and grow around it." Every non-overview core section is a folder even with one page. Renaming a core section goes through governance, not a local edit.

TanStack (verified from `docs/config.json` in TanStack/query and TanStack/router): each library has its own docs with a left sidebar in a fixed order. Query: Getting Started, Guides & Concepts, API Reference, Examples. Router: Getting Started, Installation Guides, topic groups (Core Routing, Navigation & URL State, Data & Rendering, Router Configuration), API, Integrations, ESLint, Examples. A framework selector scopes the pages; shared pages carry no framework. Page chrome (on this page, prev/next, edit link) is not verified for TanStack: its site is client-rendered.

## 3. The shell a docs reader expects

Starlight's default docs shell (verified from starlight.astro.build) is the common baseline: header with logo, search opened by Ctrl+K, links, theme selector (Light, Dark, Auto); left sidebar of grouped sections (Start Here, Guides, Components, Reference, Resources); an On this page panel of the headings; previous and next links at the foot; Edit page link to the source on GitHub; last-updated date; a skip-to-content link; heading anchors.

Docusaurus (verified from docusaurus.io/docs/sidebar): sidebars are explicit, hierarchical categories that can be collapsible, can auto-collapse siblings, and can be hideable; breadcrumbs follow the sidebar path; the same sidebar shows on every doc of its group, with previous and next.

## 4. Readers arrive from search, not the home page

Reported (search summaries, sources not opened): GitLab's docs research found users use Google or site search almost exclusively; Auth0 estimated about a 75% chance a reader who lands from search cannot orient from the sidebar and breadcrumb. New Relic's style guide says the left navigation is for browsing and search for reaching a known doc. Tom Johnson (idratherbewriting) argues each documentation group needs a persistent sidebar; usability tests point at flattening the hierarchy and better search metadata.

Consequences we apply: every page says where it sits (breadcrumb plus plugin, section and type), the sidebar opens to and marks the current page on a deep link, search is a first-class control with a keyboard shortcut, and the hierarchy stays shallow (two levels: section, page).

## 5. Content principles

Write the Docs (reported from the docs-principles page): incorrect documentation is worse than missing documentation; accept some repetition, strict DRY does not work for docs; separate examples and tutorials from dense reference so readers can skim; consistent language and formatting; keep sources next to the code they describe and let developers change docs with code. Style guides that stack: the Google developer documentation style guide, then the Microsoft Writing Style Guide, for anything the local guide leaves open (NVIDIA Dynamo's guide states this order, reported).

## 6. Build checklist

A builder applies these before handing a wiki to review:
1. Every page has one type, shown on the page (chip or label), and nothing of another type on it.
2. Each product area (plugin) has the same core sections in the same order, empty ones hidden, Overview and Get started first.
3. A toolkit-level Resources group holds FAQ, Troubleshooting and Changelog.
4. Shell: search with a shortcut, grouped sidebar, On this page, previous and next in sidebar order, edit link from the page's source, last-updated date, skip link, theme selector with an Auto option, heading anchors.
5. A deep link opens with the sidebar expanded to the page and the page's place named.
6. Content comes from the registry or raw sources, never retyped; anything not derivable is marked to be authored, not invented.
7. Both themes pass AA contrast; touch targets are 44px on narrow screens; no horizontal page scroll; keyboard reaches everything with a visible focus ring.

## 7. Review checklist and severity

A reviewer reports findings P0-P3 against the list above:
- P0: a page that mixes types so a reader would act on the wrong thing; a fact not traceable to the registry or raw sources; navigation that cannot reach a published page.
- P1: core sections missing or reordered in one area only; a deep link with no orientation; search missing or unusable by keyboard; contrast or touch-target failures; a section that is not the same name across areas.
- P2: missing last-updated, skip link, edit link or Auto theme; breadcrumb or prev/next out of sidebar order; a hierarchy deeper than two levels.
- P3: wording, ordering within a section, ranking in search.
Say what was exercised in a browser and what was only read from markup.

## 8. Not found, and refreshing

Not found in this pass: Nielsen Norman Group research specific to documentation navigation, and any evidence on the usability of On this page panels (the sources only mention it as a fix for coarse left navigation). Say so rather than citing them.

Refresh before a redesign, when this note is older than six months, or when a reviewer finds a standard it does not cover: re-run the exploration (the product-docs sites the person names plus Diátaxis, Cloudflare, Starlight, Docusaurus, Write the Docs), open every source you quote, update the date and the confidence labels, and keep one line per changed rule.

Sources: diataxis.fr/start-here; developers.cloudflare.com/style-guide/documentation-content-strategy (information-architecture, content-types); raw.githubusercontent.com/TanStack/query/main/docs/config.json and TanStack/router/main/docs/router/config.json; starlight.astro.build/getting-started; docusaurus.io/docs/sidebar; writethedocs docs-principles; gitlab.com/gitlab-org/ux-research/-/issues/1263; medium.com/auth0-design (Using research to untangle our documentation); idratherbewriting.com doc-navigation principles; docs.newrelic.com nav best practices.
