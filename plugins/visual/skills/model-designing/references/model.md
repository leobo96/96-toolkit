# DESIGN.md skeleton

```yaml
---
name: <project> design
description: <one paragraph: direction, base theme, the one accent>
colors:
  light: { <token>: "oklch(...)" }
  dark:  { <token>: "oklch(...)" }
  roles: { <role>: { light: "{colors.light.<token>}", dark: "{colors.dark.<token>}" } }
typography: { <role>: { fontFamily, fontSize, fontWeight, lineHeight } }
rounded: { <name>: <px> }
spacing: { <token>: <px> }          # flat key: value, one value per field
breakpoints: { width: [..], height: [..] }
motion: { duration-<name>: <ms>, ease-out: "cubic-bezier(...)" }
borders: { <name>: "<css>" }
components: { <component>: { <field>: <value or {ref}> } }
rules:
  - {"id": "R-<slug>", "rule": "<one sentence>", "applies": "<where>"}
responsive:
  - {"at": "<viewport>", "change": "<what changes>"}
---
```

Body, in order:

1. Title, three lines of purpose, a "To find / Look in" table.
2. `## Rules (Do's and Don'ts)`: generated from `rules`.
3. `## Colors`: generated palette, roles table, contrast table.
4. `## Typography`: scale table, then a few one-line rules.
5. `## Layout`: generated spacing and responsive tables.
6. `## Components`: one table, one row per component, plus tables for motion and mark classes.
7. `## Depth and shape`.

Generated blocks:

```
<!-- design:rules -->
<!-- /design:rules -->
```

The sync command fills the space between the markers; never edit it by hand. Typical names: `palette`, `spacing`, `rules`, `responsive`.

Companions: `DESIGN-CHANGELOG.md` (dated decisions), an optional archive of older prose, and `PRODUCT.md` for audience and anti-goals.
