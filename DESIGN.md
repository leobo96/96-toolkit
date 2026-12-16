---
name: "Leonardo Bonaventura — personal site"
description: >-
  Light-first identity card as an annotated book (Marginalia, decided
  12 Dec 2026). Carta page, Nero notte text, Blu Mediterraneo accent; dark
  is a full token remap (Carbone page, Sabbia text, Turchese Vivo accent)
  behind a toggle, never the default. Newsreader serif carries the page,
  system mono carries the marginalia rail and labels. The one vivid is the
  darkened magenta signature rule (LB mark + rule + "notes, late").
base-mode: "light"
colors:
  light:
    surface-page: "oklch(0.927 0.018 81.3)"        # Carta #EDE6DA
    surface-raised: "oklch(0.854 0.017 79.3)"        # Sabbia pallida #D5CEC3
    text-primary: "oklch(0.174 0.013 300.3)"       # Nero notte #110F15
    text-secondary: "oklch(0.404 0.02 52.1)"       # Bruno scuro #52463F
    text-inverse: "oklch(0.854 0.017 79.3)"        # Sabbia pallida
    accent-primary: "oklch(0.578 0.125 246.6)"     # Blu Mediterraneo #2F7FBF
    accent-fill: "oklch(0.507 0.106 245.7)"        # Blu scuro #276A9E
    feedback-ok: "[DA COMPILARE: website defines no feedback colors]"
    feedback-warn: "[DA COMPILARE: website defines no feedback colors]"
    feedback-error: "[DA COMPILARE: website defines no feedback colors]"
  dark:
    surface-page: "oklch(0.287 0.011 319.5)"       # Carbone #2D292E
    surface-raised: "oklch(0.335 0.012 314.7)"      # #39353B, one step lighter
    text-primary: "oklch(0.854 0.017 79.3)"        # Sabbia pallida
    text-secondary: "oklch(0.76 0.008 80)"         # #BBB6B1
    text-inverse: "oklch(0.854 0.017 79.3)"
    accent-primary: "oklch(0.675 0.102 208.5)"     # Turchese Vivo
    accent-fill: "oklch(0.507 0.106 245.7)"        # unchanged from light
    feedback-ok: "[DA COMPILARE: website defines no feedback colors]"
    feedback-warn: "[DA COMPILARE: website defines no feedback colors]"
    feedback-error: "[DA COMPILARE: website defines no feedback colors]"
typography:
  families:
    ui: '"Newsreader", Georgia, "Times New Roman", serif'
    display: '"Newsreader", Georgia, "Times New Roman", serif'
    mono: 'ui-monospace, "SF Mono", Menlo, Consolas, monospace'
  roles:
    display: { family: '"Newsreader", Georgia, "Times New Roman", serif', size: "64px", weight: "600", lineHeight: "1.05", letterSpacing: "-0.015em" }
    hero: { family: '"Newsreader", Georgia, "Times New Roman", serif', size: "64px", weight: "600", lineHeight: "1.05", letterSpacing: "-0.015em" }
    section-heading: { family: '"Newsreader", Georgia, "Times New Roman", serif', size: "30px", weight: "600", lineHeight: "1.2", letterSpacing: "-0.01em" }
    body: { family: '"Newsreader", Georgia, "Times New Roman", serif', size: "19px", weight: "400", lineHeight: "1.65", letterSpacing: "normal" }
    caption: { family: 'ui-monospace, "SF Mono", Menlo, Consolas, monospace', size: "13px", weight: "400", lineHeight: "normal", letterSpacing: "0.12em" }
rounded:
  none: "0px"
  small: "1px"
  medium: "2px"
  large: "4px"
  full: "— (no fully rounded pills)"
spacing:
  - "72px"
  - "64px"
motion:
  fast: "150ms"
  base: "280ms"
  slow: "500ms"
components:
  button-primary: "{colors.accent-fill} + {typography.body}"
  button-primary-hover: "[DA COMPILARE: website has no buttons — identity card has no call to action]"
  input-default: "{colors.surface-page} + {typography.body}"
---

# Visual direction

Source of truth: `leobo96.github.io` (`src/styles/marginalia.css` is the source of truth). Light is the base; dark is an optional full token remap.

## 1. Surfaces

Named surface types with elevation, background and border treatment:

| Surface | Background | Border | Elevation | Notes |
|---|---|---|---|---|
| `surface-page` | `{colors.surface-page}` | none | base (none) | Default page canvas; light is base |
| `surface-raised` | `{colors.surface-raised}` | `1px solid {colors.roles.border-subtle}` | one step above page | Cards, sheets, panels |
| `surface-inverse` | `{colors.text-inverse}` | none | same as page | Footer dark slab variant |

**The Elevation Rule.** Elevation is expressed only through background and border — never through invented shadow tokens. A surface that exists in code but is rendered nowhere is recorded as dormant in §Components.

## 2. Color

Palette, roles and dark-mode mapping (values verbatim from code):

- Roles: `primary`, `surface`, `inverse`, `feedback` (`ok`, `warn`, `error` — absent), plus named accents per component.
- Dark mode: light is the base state; dark remaps tokens by name, never by inventing new values.

## 3. Typography

Type scale, font family, line height, wrapping and heading hierarchy:

- Families (verbatim): UI `Newsreader serif`, display `Newsreader serif`, mono `system mono`.
- Wrapping: body text wraps at 760px.

**The Type Voice Rule.** Serif is the book (name, job-title subtitle, titles, prose); mono is the annotation (nav, group labels, captions). No role is promoted because a mock looks better.

## 4. Layout

Grid, spacing scale, breakpoints and responsive behaviour:

- Grid: Two columns on desktop: `{spacing.rail-width}` fixed rail + `{spacing.content-max}` reading column, `{spacing.page-gap}` gap, `{spacing.page-max}` page max, grid centred.
- Spacing scale: `72px`, `64px`.
- Breakpoints: `1100 / 1024 / 640 / 480 / 430 / 340px` + `max-height 850/760/640px rail`.

**The Layout Grammar Rule.** Layout decisions come from the grid and spacing scale only. A component's position, size and gap values must resolve to named spacing tokens; arbitrary pixel values are not added.

## 5. Hierarchy

Visual weight, reading order and emphasis per surface:

- Reading order: masthead/hero → section heading → body → caption, with `surface-page` weight reserved for the primary action only.
- One signature per screen: hero/rail signature is exclusive (never co-visible).

## 6. Edge cases

- Empty state: unpublished notes carry no label or number — intro declares draft state once.
- Loading: scroll reveal / skeleton / spinner token preference: website uses scroll reveal.
- Disabled: controls render at disabled opacity.
- Overflow: truncation or wrap rule: website uses wrap rule.

## 7. Icons

- Icon set: none for nav — text labels only (no icons, no numbers). Third-party tool logos: monochrome marks only.
- Sizing: relative to cap height.
- Accessible name: every icon-only control carries an alt/aria label.
- Dark-mode override: grayscale inverted in dark.
- Print override: monochrome rule for icons in print.
