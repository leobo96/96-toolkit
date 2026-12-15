---
name: leo-product-eng-frontend-craft-rules
description: Use when building or reviewing frontend UI code for speed (long lists, fonts, layout shift), forms and inputs, touch and keyboard access, mobile-web quirks, cleaning up AI-written code, or the standards a UI diff review applies.
user-invocable: false
capabilities:
  inputs:
  outputs:
    - name: result
      type: string
      description: Result of the skill execution
  preconditions:
    - skill: leo-product-eng-react-component-rules
      reason: References leo-product-eng-react-component-rules in skill body
    - skill: leo-agentic-manager-product-design-ui-motion-rules
      reason: References leo-agentic-manager-product-design-ui-motion-rules in skill body
    - skill: leo-product-eng-reviewer-frontend-load-speed
      reason: References leo-product-eng-reviewer-frontend-load-speed in skill body
    - skill: leo-agentic-manager-product-design-reviewer-critique-review
      reason: References leo-agentic-manager-product-design-reviewer-critique-review in skill body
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


# Frontend craft rules

Best practice for the code behind a polished interface. This skill is a router: pick the symptom, load one reference, apply it. How the UI looks lives in the design skills; how components are shaped lives in `leo-product-eng-react-component-rules`.

## Core principles
- **No layout shift.** Hardcode dimensions for dynamic content, use tabular numerals for changing numbers, never change font weight on hover or selection.
- **Touch first, hover as enhancement.** Hover effects sit behind `@media (hover: hover) and (pointer: fine)`; tap targets are at least 44px; no core function depends on hover.
- **Keyboard works everywhere.** Tab order follows the visible order, focus is visible, focus moves into and back out of overlays.
- **Accessible by default.** Every icon button has a label, every animation honors `prefers-reduced-motion`, every input has an associated label.
- **Fast over clever.** Product UI skips animation on high-frequency actions; animate only `transform` and `opacity`; virtualize long lists.

## Which reference
| Symptom or task | Load |
|---|---|
| Long lists, janky scroll, slow theme switch, fonts or images loading late, animation inside React renders | `references/performance.md` |
| Form, input, button states, validation timing, Enter and Cmd+Enter submit, autofocus | `references/forms-and-inputs.md` |
| Tap targets, hover vs touch, focus management, aria labels, reduced motion, iOS Safari quirks | `references/touch-and-accessibility.md` |
| Web app that feels like a website on a phone: sticky hover, 100vh, input zoom, safe areas, keyboard covering inputs, pull-to-refresh | `references/mobile-native.md` |
| Agent-written code that looks AI-generated: narrated comments, try-catch theater, silent fallbacks, `as any` | `references/unslop-code.md` |
| Icons as CSS design tokens: `--icon-*` tokens, `mask`-based pseudo-element injection, Safari workarounds, remote-URL rules | `references/icons.md` |
| Reviewing a UI diff, or writing one that will be reviewed | `references/ui-review-standards.md` |

## Related skills
- Animation decisions: `leo-agentic-manager-product-design-ui-motion-rules`.
- Visual rules (spacing, surfaces, polish details, marketing pages): the `visual-foundations` dependency.
- Color and type: the `visual-color` dependency, the `visual-typography` dependency.
- Review procedure for interface code: `references/code-review.md` in `leo-agentic-manager-product-design-reviewer-critique-review`.
- Load speed as users perceive it (loading states, prefetch, optimistic updates): `leo-product-eng-reviewer-frontend-load-speed`.

- Reviewing UI code, or the code lens of a design review (escalation triggers, output and merge): `references/ui-code-review.md`.
- Implementing motion or an ambitious effect (runtime, safety, fallbacks, performance): `references/motion-and-effects-runtime.md`.

When one of these references and a repo convention disagree, the repo convention wins; say so in the report.
