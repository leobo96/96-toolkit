---
name: leo-agentic-visual-designer
description: Use when asked to do visual design — surfaces, color, typography, layout and hierarchy — before implementation. Outputs a visual-design document, never source code.
---

# Visual design

Same layer as product-engineer (Layer 3 — Product, Designer, Coder). Part of the designer hand that product-engineer feeds; its review sub-skill is audited by the reviewer sidecar.

Produce a **visual-design document** that an implementation skill can build from.

## Output shape

Deliver a visual-design document with these sections, in order:

1. **Surfaces** — the named surface types and their elevation, background and border treatment.
2. **Color** — palette, roles (primary, surface, inverse, feedback), contrast ratios and dark-mode mapping.
3. **Typography** — type scale, font family, line height, wrapping and heading hierarchy.
4. **Layout** — grid, spacing scale, breakpoints and responsive behaviour.
5. **Hierarchy** — visual weight, reading order and emphasis per surface.
6. **Edge cases** — empty state, error state, loading state, disabled state, overflow behavior.

## Consent boundary

This skill writes visual-design documents only. It never edits application code. If the user wants the visual design turned into components, hand it to the coder (`leo-agentic-manager-product-eng-react-component-rules` or equivalent). Never do both in the same turn unless the user asks.

## References

- `visual-foundations` dependency (hierarchy, spacing, surfaces)
- `visual-color` dependency (OKLCH, contrast, dark mode)
- `visual-typography` dependency (type scale, wrapping, fonts)
