# Spacing tokens

How mature design systems define spacing, and the rules a project's `spacing` group follows. Researched 17 Dec 2026 from the sources at the end; the Leo site (`leobo96.github.io`) is the worked example.

## What the industry does

| System | Base | Names | Values (px) |
|---|---|---|---|
| Atlassian | 8 | `space.<percent of base>` (`space.100` = 8) | 0, 2, 4, 6, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80; negatives to -32 |
| USWDS | 8 | multiples of the unit (`2` = 16), half steps `05`, `105` | 1, 2, 4 to 80 by 8s, 120; named large sizes (`card`, `tablet`, `desktop`) |
| Polaris | 4 | `space-<multiplier>` | 4-based; tokens are for space only, not width, height or outline offset |
| Tailwind | 4 | bare number x 4px | 0.5 to 96 |

Shared pattern: one base unit (4 or 8), a bounded scale, small steps below the base for fine detail, no more than about 14 to 16 steps, and tokens named by an ordinal or multiplier, not by use.

## Rules

1. **One base, a bounded scale.** Pick 4 or 8. Steps double early (2, 4, 8) then grow by the base (12, 16, 24, 32), then jump (40, 48, 64, 72+). Every step has a job; a step with no use is removed.
2. **Two layers.** Primitives are the scale (`spacing-8`). Semantic aliases name a recurring layout decision (`page-gap`, `section-y`, `rail-width`) and reference a primitive or hold one value. Markup uses the alias when one exists, the primitive otherwise.
3. **Name by value or role, never by feel.** Numeric names (`8`, `12`) stay true when the value is retuned only if you accept renaming; t-shirt names (`sm`, `md`) hide the value but cannot be inserted between steps. Pick one family per scale and keep it. Role aliases always describe the role, not the number.
4. **Space only.** Spacing tokens drive padding, margin, gap and offsets. Fixed component geometry (icon size, portrait width, hairline) is a sizing token, kept in a separate group, even if the build tool shares one namespace.
5. **Everything on the scale.** No raw px in a spacing class, no arbitrary value, no `calc()` with a px literal. A new step is added to the scale (and the design file) first, then used.
6. **Viewport-driven values override the same token** at the breakpoint; the class never changes.
7. **Negative space is explicit.** Define negatives only when used.
8. **Density comes from the scale, not new numbers.** Compact UI uses the lower steps (0 to 8), standard UI 12 to 24, page-level layout 32 and up.

## Tailwind v4 mapping

- Reset the defaults (`--spacing-*: initial` or `--*: initial`) so the base 4px multiplier cannot leak; define `--spacing-0`.
- Each `--spacing-<name>` generates `p-`, `m-`, `gap-`, `inset-`, `w-`, `h-`, `scroll-m-` and more. Because sizes share the namespace, keep sizing steps visibly named (`portrait`, `entry-figure`) so a spacing class never reads a size token by accident.
- Enforce with a lint check that fails on `[..]` in class strings.

## Review checks

- Count distinct spacing values in use: more than the scale has is a finding.
- Any step used once is a candidate for a semantic alias or removal.
- Page-level and component-level spacing come from different ends of the scale.

## Sources

- Atlassian spacing: https://atlassian.design/foundations/spacing
- USWDS spacing units: https://designsystem.digital.gov/design-tokens/spacing-units/
- Polaris layout tokens (space tokens not for non-space declarations): https://polaris-react.shopify.com/design/layout/layout-tokens
- Naming debate (numeric vs t-shirt, semantic layer): https://designtokens.substack.com/p/dimensional-scales-from-base-value and https://medium.com/@ethersystem/generating-design-system-spacing-aa69714160bc
