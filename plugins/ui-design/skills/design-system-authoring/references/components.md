# Design-system components

Each component answers one question and nothing is written twice. Built only from tokens; no `className` or `style` prop; props limited to contract variants.

## Output shape

One React component per contract in `src/components/`.

## Rules

- Built only from tokens — no raw colour, spacing or type values inside a component
- No `className` prop and no `style` prop on any component
- Props list only the variants its contract has
- One component per contract; each contract names its component and the checks that enforce it

## DESIGN.md gate

Your part: `components`. Build only from its fields; one home per component.

Also read `no-classname-prop.md` in this folder.
