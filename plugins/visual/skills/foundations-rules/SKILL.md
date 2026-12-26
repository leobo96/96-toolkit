---
name: foundations-rules
description: Use when designing or auditing how a surface looks - hierarchy, spacing, icons, shadows and borders, nested radii, dark-mode depth, finishing details - or when a screen or page looks off and needs a visual audit. The foundations shared by UI, web and slide design.
allowed-tools: ''
user-invocable: false
capabilities:
  inputs:
  outputs:
    - name: result
      type: string
      description: Result of the skill execution
  preconditions:
    - skill: color-rules
      reason: References color-rules in skill body
    - skill: typography-rules
      reason: References typography-rules in skill body
    - skill: designer
      reason: Requires designer dependency port
    - skill: web-design
      reason: Requires web-design dependency port
  effects:
    - asks_user: false
      writes_outside: false
  eval:
    pass_criteria:
      - Skill completes without error
      - Output matches expected format
    timeout: 60
---


# Visual foundations

Judgment for how a surface looks, as paired right and wrong decisions. This skill is a router: name what looks off, load one reference. Color and type have their own skills (`color-rules`, `typography-rules`); UI motion and interaction patterns stay with the product team.

## Core principles
- **Hierarchy before decoration.** One primary action per view; size, weight and contrast carry order, not extra boxes.
- **Space is the layout.** Group by proximity, keep a spacing scale, align by eye after the math.
- **Every control has every state.** Default, hover, focus, active, disabled, loading, error, empty. A missing state is a defect.
- **Depth is a system.** Shadows over borders for elevation; derive nested radii from the parent radius; dark mode flattens shadows to rings.
- **Finish is cheap and visible.** No layout shift, no font-weight change on hover, tabular numerals for changing numbers, real typographic characters.
- **Restraint.** A product screen with fewer effects reads as more confident than one with many.

## Which reference
| Symptom or task | Load |
|---|---|
| Before handing off a design, or reviewing one: the scored principles with their IDs | `references/principles.md` |
| Looks off, needs an audit; hierarchy, spacing, layout, information architecture, interaction states, UI copy, common mistakes checklist | `references/foundations.md` |
| Choosing or drawing icons, empty-state or error illustrations | `references/icons-and-illustrations.md` |
| Defining or auditing a spacing scale, spacing token names, semantic aliases, spacing vs sizing tokens | `references/spacing-tokens.md` |
| Cards, modals, dropdowns, elevation, borders vs shadows, nested radii, gradients, fades, image outlines, dark-mode surfaces | `references/surfaces.md` |

## Related skills
- Color: `color-rules`. Type: `typography-rules`.
- Web design (landing, pricing, docs, blog, portfolio) is reached through the `web-design` dependency.
- UI design (forms, flows, operate surfaces, interface polish, motion, UI copy) is reached through the `designer` dependency.

Use the project's own tokens and design system first; these references fill the gaps it does not decide. A choice the design system already made is not reopened here.
- Fixing a screen's structure (reading order, grouping, rhythm, density, adaptation): `references/layout-method.md`.

## DESIGN.md gate

Before work, run the `model-designing` gate: P0 means stop, never design on a guess. Your part: `spacing`, `rounded`, `borders` and the depth rules. Spacing, radii, borders and elevation come from tokens; the flat and ledger rules hold. A deviation from a token or rule is a finding or a recorded decision, never a quiet change.
