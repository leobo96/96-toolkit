---
name: leo-typography-rules
description: Use when choosing or fixing text on the web - typefaces and font files, variable-font axes, type scale, leading and tracking, line length, wrapping and truncation, underlines, selection, form text, WCAG floors, or a CSS-to-Tailwind lookup.
user-invocable: false
capabilities:
  inputs:
  outputs:
    - name: result
      type: string
      description: Result of the skill execution
  preconditions:
    - skill: leo-color-rules
      reason: References leo-color-rules in skill body
    - skill: leo-foundations-rules
      reason: References leo-foundations-rules in skill body
  effects:
    - asks_user: false
      writes_outside: false
  eval:
    pass_criteria:
      - Skill completes without error
      - Output matches expected format
    timeout: 60
---


# Typography

Prescriptive rules for text on the web. This skill is a router: load the full guide for the rule set and checklist, or one focused reference for the topic at hand. Color is `leo-color-rules`; layout and hierarchy are `leo-foundations-rules`.

## Core rules
- **Files first.** Self-host WOFF2, preload the one or two faces above the fold, set `font-display` deliberately, and match fallback metrics so swapping does not shift layout.
- **Scale is a system.** A small set of sizes on a ratio, one body size, line-height set per size, never per element.
- **Lines are measured.** Body line length 45 to 75 characters; looser leading for long lines, tighter for large headings; tracking tightens as size grows.
- **Wrap on purpose.** `text-wrap: balance` for headings, `pretty` for paragraphs, explicit truncation with a tooltip or expansion path.
- **Real characters.** Curly quotes, proper dashes, ellipsis, non-breaking space where a break reads wrong.
- **Floors.** Body text 16px minimum on mobile inputs, contrast per WCAG, respect user zoom and font-size settings.

## Which reference
| Task | Load |
|---|---|
| Audit existing text code, fast diagnoses, the full checklist | `references/typography-guide.md` |
| Picking, pairing, formats and licensing of typefaces | `references/typefaces-and-formats.md` |
| Variable-font axes, OpenType features, what a font can do | `references/font-capabilities.md` |
| Type scale, vertical rhythm, sizes and weights | `references/scale-and-rhythm.md` |
| Leading, tracking, line length, wrapping, truncation, hyphenation | `references/line-behavior.md` |
| Underlines, selection, form text, accessibility floors | `references/polish-and-accessibility.md` |
| Translating a typographic decision into Tailwind classes | `references/tailwind-map.md` |
| Improving hierarchy inside an established world (assess, set roles, apply, verify) | `references/type-system-method.md` |

The project's own type tokens come first; these references fill the gaps they leave.

- **Roles, not overrides:** give each text style a named role (`--text-<role>` token plus utilities) and pass only the role at call sites, never size, weight, colour or `className`. Details: `leo-design-md-model` `references/tailwind-migration.md`.

## DESIGN.md gate

Before work, run the `leo-design-md-model` gate: P0 means stop, never design on a guess. Your part: `typography` and the type rules (voice, size floors). Sizes, families and weights come from the scale. A deviation from a token or rule is a finding or a recorded decision, never a quiet change.
