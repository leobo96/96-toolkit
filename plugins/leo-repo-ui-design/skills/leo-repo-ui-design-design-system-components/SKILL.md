---
name: leo-repo-ui-design-design-system-components
description: Use when defining React/TypeScript components — each built only from tokens, typed props limited to contract variants, no className or style prop.
user-invocable: false
---
# Design-system components

Each component answers one question and nothing is written twice. Built only from tokens; no `className` or `style` prop; props limited to contract variants.

## Output shape

One React component per contract in `src/components/`.

## Rules

- Built only from tokens — no raw colour, spacing or type values inside a component
- No `className` prop and no `style` prop on any component
- Props list only the variants its contract has
- One component per contract; each contract names its component and the checks that enforce it
