---
name: designing-visual
description: Use when asked to do visual design before implementation, or DESIGN.md init from real code. Outputs DESIGN.md, never source code.
user-invocable: false
capabilities:
  inputs:
  outputs:
    - name: result
      type: string
      description: Result of the skill execution
  preconditions:
    - skill: design-repository
      reason: No design before Mobbin and Refero references
    - skill: visual-color
      reason: Requires visual-color dependency port
    - skill: visual-typography
      reason: Requires visual-typography dependency port
    - skill: visual-foundations
      reason: Requires visual-foundations dependency port
  effects:
    - asks_user: false
      writes_outside: false
  eval:
    pass_criteria:
      - Skill completes without error
      - Output matches expected format
    timeout: 60
---


# Visual design

**References first.** Do not design until the gate of the `design-repository` dependency has passed: references from Mobbin and from Refero, searched and recorded.

Same layer as product-engineer (Layer 3 — Product, Designer, Coder). Part of the designer hand that product-engineer feeds; its review sub-skill is audited by the reviewer sidecar.

## Scope

In scope: visual design of a surface, flow or page — surfaces, color, typography, layout and hierarchy — expressed as the file `design.md`, the consumable designing-visual document that an implementation skill can build from.

Before any design work begins, verify the design system is initialized: `DESIGN.md` exists and is not a placeholder (`[DA COMPILARE]`), and the token schema, component contracts, and harness checks are present. If the system is missing or incomplete, close the gaps first — block designer work until the design system is ready.

Out of scope: CSS, Tailwind classes, React components, production code, implementation decisions. This skill never writes or reviews code. Code review belongs to the code reviewer. If the user wants the visual design turned into components, hand `design.md` to the coder for implementation.

## Output shape

Deliver `DESIGN.md` in the `model-designing` model (frontmatter tokens and rules, table-first body). Cover these dimensions; each maps to a model section (Surfaces to depth and components, Color to `colors`, Typography to `typography`, Layout to `spacing` and `responsive`, Hierarchy to `rules`, Edge cases and Icons to `components`):

1. **Surfaces** — the named surface types and their elevation, background and border treatment.
2. **Color** — palette, roles (primary, surface, inverse, feedback), contrast ratios and dark-mode mapping.
3. **Typography** — type scale, font family, line height, wrapping and heading hierarchy.
4. **Layout** — grid, spacing scale, breakpoints and responsive behaviour. Spacing scale and token names follow `references/spacing-tokens.md`.
5. **Hierarchy** — visual weight, reading order and emphasis per surface.
6. **Edge cases** — empty state, error state, loading state, disabled state, overflow behavior.
7. **Icons** — icon tokens (name → SVG path/data), default icon per component type or state, sizing relative to cap height, spacing from adjacent text, accessible name (alt text) for icon-only controls, dark-mode and print overrides, monochrome vs multi-color rule.

## Consent boundary

This skill writes designing-visual documents only. It never edits application code. Never do both design and implementation in the same turn unless the user asks.

## DESIGN.md gate

Follow the `model-designing` model: write `DESIGN.md` in it and nowhere else.

- **Before designing:** run its gate. A missing or placeholder file (P0) is built in the model first; an off-model file (P1/P2) is fixed or recorded before new work.
- **After designing:** run it again. Zero P0/P1 findings is a precondition for handing `DESIGN.md` to review.

## Scoring system

Visual-design reviews of this skill's output produce one visual number, 0–100, built from six dimensions. Each dimension scores 0–4: 4 genuinely excellent, nothing to add; 3 good, minor gaps; 2 partial, real gaps; 1 mostly failing; 0 absent.

| Dimension | Weight | What it covers |
|---|---|---|
| Surfaces | 18% | named surface types, elevation, background, border treatment |
| Color | 22% | palette, roles (primary, surface, inverse, feedback), contrast ratios, dark-mode mapping |
| Typography | 18% | type scale, font family, line height, wrapping, heading hierarchy |
| Layout | 18% | grid, spacing scale, breakpoints, responsive behaviour |
| Hierarchy | 9% | visual weight, reading order, emphasis per surface |
| Edge cases | 5% | empty, error, loading, disabled states, overflow behavior |
| Icons | 10% | icon tokens, defaults per component/state, sizing, spacing, alt text, dark-mode/print overrides, monochrome vs multi-color rule |

Score = Σ weight × (dimension / 4 × 100), rounded. A dimension with nothing to judge scores 4, not n/a; a dimension that should exist and does not is a finding, not an exemption.

Finding caps: a P0 or P1 finding caps its dimension at 2; a P2 caps at 3; P3 never caps.

Caps and verdict:
- Any P0: score capped at 59, verdict **Blocked**.
- Approve with changes: no P0, but any P1, or score under 85.
- Ship it: no P0 or P1 and score at least 85.

Bands: 90–100 excellent, 75–89 good, 60–74 needs work, 0–59 poor or blocked. Never round up into a band.

Independence: the reviewer never scores its own design or this session's design. The review runs in a spawned or fresh session, never the one that produced the document.

## References

- `DESIGN.md` — visual identity reference.
- `visual-foundations` dependency (hierarchy, spacing, surfaces)
- `visual-color` dependency (OKLCH, contrast, dark mode)
- `visual-typography` dependency (type scale, wrapping, fonts)
