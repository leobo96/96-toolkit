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

# Design

This site extends the shared Marginalia `@leobo96/design-system`, where core design tokens, rules, and logic reside. The source of truth for site-specific extensions is `src/styles/site.css` (or `marginalia.css` in the shared system where applicable).

See also: [PRODUCT.md](PRODUCT.md), [DESIGN-CHANGELOG.md](DESIGN-CHANGELOG.md), [DESIGN-ARCHIVE.md](DESIGN-ARCHIVE.md).
