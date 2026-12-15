---
name: "[DA COMPILARE: ask user — visual identity name]"
description: "[DA COMPILARE: ask user — two or three sentences describing the identity, including which mode is the base when light and dark both exist]"
base-mode: "[DA COMPILARE: ask user — light or dark is the base state]"
colors:
  light:
    surface-page: "[DA COMPILARE: extract from code]"
    surface-raised: "[DA COMPILARE: extract from code]"
    text-primary: "[DA COMPILARE: extract from code]"
    text-secondary: "[DA COMPILARE: extract from code]"
    text-inverse: "[DA COMPILARE: extract from code]"
    accent-primary: "[DA COMPILARE: extract from code]"
    accent-fill: "[DA COMPILARE: extract from code]"
    feedback-ok: "[DA COMPILARE: extract from code]"
    feedback-warn: "[DA COMPILARE: extract from code]"
    feedback-error: "[DA COMPILARE: extract from code]"
  dark:
    surface-page: "[DA COMPILARE: ask user — dark remap of light token, or absent if single-mode]"
    surface-raised: "[DA COMPILARE: extract from code]"
    text-primary: "[DA COMPILARE: extract from code]"
    text-secondary: "[DA COMPILARE: extract from code]"
    text-inverse: "[DA COMPILARE: extract from code]"
    accent-primary: "[DA COMPILARE: extract from code]"
    accent-fill: "[DA COMPILARE: extract from code]"
    feedback-ok: "[DA COMPILARE: extract from code]"
    feedback-warn: "[DA COMPILARE: extract from code]"
    feedback-error: "[DA COMPILARE: extract from code]"
typography:
  families:
    ui: "[DA COMPILARE: extract from code]"
    display: "[DA COMPILARE: extract from code]"
    mono: "[DA COMPILARE: extract from code]"
  roles:
    display: { family: "[DA COMPILARE: extract from code]", size: "[DA COMPILARE: extract from code]", weight: "[DA COMPILARE: extract from code]", lineHeight: "[DA COMPILARE: extract from code]", letterSpacing: "[DA COMPILARE: extract from code]" }
    hero: { family: "[DA COMPILARE: extract from code]", size: "[DA COMPILARE: extract from code]", weight: "[DA COMPILARE: extract from code]", lineHeight: "[DA COMPILARE: extract from code]", letterSpacing: "[DA COMPILARE: extract from code]" }
    section-heading: { family: "[DA COMPILARE: extract from code]", size: "[DA COMPILARE: extract from code]", weight: "[DA COMPILARE: extract from code]", lineHeight: "[DA COMPILARE: extract from code]", letterSpacing: "[DA COMPILARE: extract from code]" }
    body: { family: "[DA COMPILARE: extract from code]", size: "[DA COMPILARE: extract from code]", weight: "[DA COMPILARE: extract from code]", lineHeight: "[DA COMPILARE: extract from code]", letterSpacing: "[DA COMPILARE: extract from code]" }
    caption: { family: "[DA COMPILARE: extract from code]", size: "[DA COMPILARE: extract from code]", weight: "[DA COMPILARE: extract from code]", lineHeight: "[DA COMPILARE: extract from code]", letterSpacing: "[DA COMPILARE: extract from code]" }
rounded:
  none: "[DA COMPILARE: extract from code]"
  small: "[DA COMPILARE: extract from code]"
  medium: "[DA COMPILARE: extract from code]"
  large: "[DA COMPILARE: extract from code]"
  full: "[DA COMPILARE: extract from code]"
spacing:
  - "[DA COMPILARE: extract from code — first scale step the code actually uses]"
  - "[DA COMPILARE: extract from code — second step; do not complete the pattern]"
motion:
  fast: "[DA COMPILARE: extract from code]"
  base: "[DA COMPILARE: extract from code]"
  slow: "[DA COMPILARE: extract from code]"
components:
  button-primary: "{colors.accent-fill} + {typography.body}"
  button-primary-hover: "[DA COMPILARE: extract from code — derived from code, not computed here]"
  input-default: "{colors.surface-page} + {typography.body}"
---

# Visual direction

Source of truth note: placeholders marked `ask user` are qualitative decisions init needs you to answer — init never invents them. Placeholders marked `extract from code` are copied verbatim from the target project's CSS/token files in the project's own format (oklch stays oklch); if the code doesn't have them they stay placeholders or are dropped. Nothing numeric is invented.

## 1. Surfaces

Named surface types with elevation, background and border treatment:

| Surface | Background | Border | Elevation | Notes |
|---|---|---|---|---|
| `surface-page` | `{colors.surface-page}` | none | base (none) | Default page canvas; light is base mode unless code states otherwise |
| `surface-raised` | `{colors.surface-raised}` | `[DA COMPILARE]` | one step above page | Cards, sheets, panels |
| `surface-inverse` | `{colors.text-inverse}` | none | same as page | Footer or dark-panel variant when dark mode exists |

**The Elevation Rule.** Elevation is expressed only through background and border — never through invented shadow tokens. A surface that exists in code but is rendered nowhere is recorded as dormant in §Components.

## 2. Color

Palette, roles and dark-mode mapping (values verbatim from code, light and dark sets recorded when the project has both):

- Roles: `primary`, `surface`, `inverse`, `feedback` (`ok`, `warn`, `error`), plus named accents per component where code defines them.
- Dark mode: light is the base state `[DA COMPILARE: confirm which mode is base]`; dark remaps tokens by name, never by inventing new values.
- Contrast pairings (ratios not yet computed — awaiting verbatim token values; WCAG targets stated for reference only):

| Pairing | Mode | Computed ratio | WCAG target | Status |
|---|---|---|---|---|
| `text-primary` on `surface-page` | light | not computed | 4.5:1 body / 3:1 large | not computed |
| `text-secondary` on `surface-page` | light | not computed | 4.5:1 | not computed |
| `text-inverse` on `accent-primary` | both | not computed | 4.5:1 | not computed |
| `text-primary` on `surface-page` | dark | not computed | 4.5:1 | not computed |

A pairing below AA for its text size is flagged here, not hidden by omission. A colour that only passes on one surface says so next to the token.

## 3. Typography

Type scale, font family, line height, wrapping and heading hierarchy:

- Families (verbatim from code): UI `[DA COMPILARE]`, display `[DA COMPILARE]`, mono `[DA COMPILARE]`.
- Roles and scales: `display`, `hero`, `section-heading`, `body`, `caption` — each with family, size, weight, line height, letter spacing as in frontmatter; breakpoint variants stated in comments only where the code has them.
- Wrapping: body text wraps at `[DA COMPILARE: max-width from code]`.

**The Type Voice Rule.** A role is used exactly where the code uses it: `hero` for landing-page mastheads, `section-heading` for page sections, `body` for prose, `caption` for auxiliary text. No role is promoted because a mock looks better.

## 4. Layout

Grid, spacing scale, breakpoints and responsive behaviour:

- Grid: `[DA COMPILARE: column count and gutters from code]`.
- Spacing scale: the steps the code actually uses, in order — `[DA COMPILARE]`, `[DA COMPILARE]` — no completed-the-pattern additions.
- Breakpoints: `[DA COMPILARE: breakpoints from code]`; responsive behaviour changes only at those breakpoints.

**The Layout Grammar Rule.** Layout decisions come from the grid and spacing scale only. A component's position, size and gap values must resolve to named spacing tokens; arbitrary pixel values are not added.

## 5. Hierarchy

Visual weight, reading order and emphasis per surface:

- Reading order on every surface: masthead/hero → section heading → body → caption, with `surface-page` weight reserved for the primary action only.
- Emphasis is applied through size and weight steps in the type scale, never through colour alone (colour is never the sole carrier of information).

**The Accent Discipline Rule.** `accent-primary`/`accent-fill` appear on the primary interactive element per surface and nowhere else as decoration. Accent as text is declared only next to a computed contrast ratio.

## 6. Edge cases

Empty state, error state, loading state, disabled state, overflow behavior:

- Empty: `[DA COMPILARE: empty-state pattern from code, else absent]`
- Error: `{colors.feedback-error}` used for message text and borders only
- Loading: `[DA COMPILARE: skeleton or spinner token from code]`
- Disabled: controls render at `[DA COMPILARE: disabled opacity from code]` with no interactive states
- Overflow: `[DA COMPILARE: truncation/wrap rule from code]`

## 7. Icons

Icon tokens (name → SVG path/data), defaults per component type or state, sizing relative to cap height, spacing from adjacent text, accessible name (alt text) for icon-only controls, dark-mode and print overrides, monochrome vs multi-color rule:

- Icon set: `[DA COMPILARE: icon library or inline SVG tokens from code]`
- Default icon per component/state: `[DA COMPILARE]`
- Sizing: `[DA COMPILARE: size relative to cap height from code]`
- Spacing from adjacent text: `[DA COMPILARE: spacing token from code]`
- Accessible name: every icon-only control carries an alt/aria label `[DA COMPILARE: label source from code]`
- Dark-mode override: `[DA COMPILARE]`
- Print override: icons print in `[DA COMPILARE: monochrome rule from code]`
- Monochrome vs multi-color: `[DA COMPILARE: extract from code — rule from code]`

## Ask the user — qualitative gaps init cannot resolve

Init inspects the project first (CSS, tokens, assets, live surfaces) and infers everything it can. These questions cannot be inferred from code; they must come from the user:

1. **Visual identity name** — what is the name of this visual system?
2. **Identity language** — two or three sentences describing the look (e.g. "brutalist editorial," "soft pastel SaaS," "high-contrast technical docs").
3. **Base mode** — when both light and dark exist, which is the base state? Light is assumed unless you say otherwise.
4. **Canonical variant** — if two live variants exist, which is canonical? The other becomes dormant.
5. **Dark-mode remap** — for single-mode projects, confirm whether dark mode exists at all; if so, surface-page dark is a user decision, not an extracted value.
6. **Icon set** — icon library or inline SVG tokens?
7. **Empty state** — what pattern should empty states follow?
8. **Loading state** — skeleton or spinner token preference?
9. **Overflow behavior** — truncation or wrap rule?
10. **Print behavior** — monochrome rule for icons in print?

Answer these qualitatively. Init never asks for numeric tokens — those come from code extraction.

## Workflow branch — init vs extraction

**Default: init.** When the user asks for a UI refresh, redesign pass or visual polish, run init unless they specify extraction. Init opens the `Ask the user` questions above, captures qualitative direction, and writes/updates DESIGN.md's frontmatter and body.

**Extraction mode.** When the user explicitly specifies extraction, do not run init's question loop. Instead merge existing DESIGN.md + missing tokens: keep every value already in DESIGN.md, then add any tokens present in code but absent from DESIGN.md, marking new additions `[DA COMPILARE: extract from code]` until verified. Divergences go to code, never the reverse.

If DESIGN.md does not exist yet and extraction is specified, treat it as init with an empty existing set — all tokens are missing, so every token becomes a placeholder awaiting code or user input.

## Validation status (per references/validation.md, not yet run)

No token source was identified in this repo, so extraction checks cannot run yet. The `ask user` answers above populate first; once pointed at a target project's CSS/token files:

1. **Frontmatter parses** — YAML parse of the frontmatter; quoted colour functions (`"oklch(...)"`, `"color-mix(...)"`) are the usual failure — fix quoting, never the value.
2. **Every reference resolves** — every `{path.to.token}` reference resolved against the token tree; unresolved reference = defect. Primitives referencing primitives fail by rule.
3. **Tokens verbatim from code** — diff every frontmatter value marked `extract from code` against the project's CSS/token source; invented values removed or marked `[DA COMPILARE: ...]`.
4. **Contrast computed numerically** — WCAG ratio computed from actual colour values (oklch/color-mix converted to sRGB first) for every text/background pairing in both modes; only computed ratios declared.
5. **Named rules against code** — each named rule checked against at least one place in the built project; a rule with no instance is aspiration, moved to placeholder or cut.
6. **Dormancy declared** — tokens and components defined but rendered nowhere listed as dormant; unverifiable dormancy stated, not guessed.

## Handoff

This document is a visual-direction scaffold, not a validated DESIGN.md extraction. To make it real: point me at the target project's CSS/token files and name the surface this direction is for. I will extract tokens verbatim, compute contrast ratios, verify named rules against code, and hand the file to independent review through the visual-review dependency — the builder never scores its own extraction.
