# visual

## visual

# visual (1.0.0)

Visual design foundations shared by every surface, as a library: visual foundations (hierarchy, spacing, surfaces, icons), colour rules (OKLCH, contrast, dark mode) and typography rules (type scale, leading, fonts). Web design rules for landing, pricing, docs, blog and portfolio (including immersive scroll), workflows that create or refresh a web page, and slide design rules for decks and presentations build on these foundations, judged by the parallel visual reviewer in a fresh context, plus DESIGN.md init recording a project's visual identity layer from its real code. UI design stays with the product team.

Source: `./plugins/visual`

## Skills (15)

- [`color-rules`](skills/color-rules.md) — Use when picking, converting or auditing CSS colors in OKLCH - hex or HSL migration, tonal scales and palettes, dark mode, APCA and WCAG contrast, sRGB or Display P3 gamut, Tailwind v4 theme tokens.
- [`design-system-initializing`](skills/design-system-initializing.md) — Use when extracting a project's DESIGN.md visual identity layer from real code and assets. Not for designing or reviewing a page or deck, or inventing a brand.
- [`diagram-designing`](skills/diagram-designing.md) — Use when creating charts and diagrams (architecture flows, flowcharts, sequence diagrams, state machines, data models, timelines, bar/line/pie/scatter charts) as self-contained HTML/SVG artifacts with an editorial design system.
- [`foundations-rules`](skills/foundations-rules.md) — Use when designing or auditing how a surface looks - hierarchy, spacing, icons, shadows and borders, nested radii, dark-mode depth, finishing details - or when a screen or page looks off and needs a visual audit. The foundations shared by UI, web and slide design.
- [`model-designing`](skills/model-designing.md) — Use when a design or UI task needs the DESIGN.md model - to check that DESIGN.md exists and follows the model, to write or restructure one, or to verify a surface or stylesheet against its tokens and rules.
- [`site-ui-refreshing`](skills/site-ui-refreshing.md) — Use when changing the look of the leobo96.github.io personal site per its DESIGN.md tokens: preconditions, guard rails and consent boundary.
- [`slide-design-rules`](skills/slide-design-rules.md) — Use when designing, restyling or auditing a slide deck or presentation - cover, section dividers, action titles, diagrams, pacing, speaker notes. Not for a landing or web page, and not for app UI.
- [`typography-rules`](skills/typography-rules.md) — Use when choosing or fixing text on the web - typefaces and font files, variable-font axes, type scale, leading and tracking, line length, wrapping and truncation, underlines, selection, form text, WCAG floors, or a CSS-to-Tailwind lookup.
- [`visual-critiquing`](skills/visual-critiquing.md) — Use when reviewing or critiquing a visual layer — landing, docs, blog, portfolio, slide deck, app screen or form. Reports findings P0-P3 and score; never grades its own work.
- [`visual-design-builder-agent-soul`](skills/visual-design-builder-agent-soul.md) — Use when building visual designs from briefs — surfaces, color, typography
- [`visual-design-reviewer-agent-soul`](skills/visual-design-reviewer-agent-soul.md) — Use when reviewing visual designs — adversarial critique and scoring
- [`visual-designing`](skills/visual-designing.md) — Use when asked to do visual design before implementation, or DESIGN.md init from real code. Outputs DESIGN.md, never source code.
- [`visual-direction-agent-soul`](skills/visual-direction-agent-soul.md) — Use when establishing visual foundations (color, typography, spacing, rounded, motion, borders, depth, rules) as a precondition gate for component-library and design-flow agents.
- [`web-design-rules`](skills/web-design-rules.md) — Use when designing, redesigning or auditing a web surface a visitor reads or acts on - landing, pricing, docs, blog, portfolio, personal site. Not for app UI, dashboards or forms, which are product design.
- [`web-page-building`](skills/web-page-building.md) — Use when building or changing a public web page - landing, marketing, pricing, docs, blog, portfolio. Not for app screens, decks or the leobo96 personal site, which has its own refresh rules.

## Agents (2)

- [`visual-design-builder`](agents/visual-design-builder.md) — Visual-design builder: produces visual designs — surfaces, color, typography, layout and hierarchy — from a brief. Verifies the design system is initialized before designing; closes gaps in DESIGN.md, tokens, components, contracts and rules when missing. Outputs visual design documents, never production code.
- [`visual-design-reviewer`](agents/visual-design-reviewer.md) — Visual-design reviewer: adversarial critique of visual designs — scores surfaces, finds defects, never grades its own work. Assumes the design is wrong until proven right. Also reviews design-system completeness: DESIGN.md, tokens, components, contracts, CMP-01 to CMP-04.


---

## Plugin: `visual`

**15 skill(s):**

- [`color-rules`](skills/color-rules.md)
- [`design-system-initializing`](skills/design-system-initializing.md)
- [`diagram-designing`](skills/diagram-designing.md)
- [`foundations-rules`](skills/foundations-rules.md)
- [`model-designing`](skills/model-designing.md)
- [`site-ui-refreshing`](skills/site-ui-refreshing.md)
- [`slide-design-rules`](skills/slide-design-rules.md)
- [`typography-rules`](skills/typography-rules.md)
- [`visual-critiquing`](skills/visual-critiquing.md)
- [`visual-design-builder-agent-soul`](skills/visual-design-builder-agent-soul.md)
- [`visual-design-reviewer-agent-soul`](skills/visual-design-reviewer-agent-soul.md)
- [`visual-designing`](skills/visual-designing.md)
- [`visual-direction-agent-soul`](skills/visual-direction-agent-soul.md)
- [`web-design-rules`](skills/web-design-rules.md)
- [`web-page-building`](skills/web-page-building.md)
