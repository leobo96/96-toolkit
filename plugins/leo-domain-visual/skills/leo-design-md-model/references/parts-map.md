# Parts map

Each design skill checks its own slice of the model and reports deviations by check or rule id.

| Skill | Its part of DESIGN.md | What it verifies |
|---|---|---|
| `leo-visual-design` | Whole file | Writes it in the model; runs the full gate before and after |
| `leo-visual-critique-review` | Whole file and the surface | Runs the gate as a cold pass; scores the surface against `rules` |
| `leo-color-rules` | `colors`, contrast table | Every colour comes from a token; roles and dark map exist; contrast table matches |
| `leo-typography-rules` | `typography`, type rules | Sizes, families and weights come from the scale; voice rules hold |
| `leo-foundations-rules` | `spacing`, `rounded`, `borders`, depth rules | Spacing, radii, borders and depth follow the tokens and flat/ledger rules |
| `leo-web-design-rules` | Rules, sections, imagery rules | Page structure and imagery follow `rules` and the sections table |
| `leo-ui-motion-rules` | `motion`, reduced-motion rule | Durations and easing are tokens; reduced motion is honoured |
| `leo-design-system-tokens` | Frontmatter token groups | Tokens are fields, not comments; the sync and check commands exist |
| `leo-design-system-rules` | `rules`, `responsive` | Rules are ids with one sentence; each is checkable |
| `leo-design-system-components`, `-contracts`, `-cmp-checks` | `components` | Components use only token fields; one home per component |
| `leo-design-system-harness` | Gate | Runs the checker first, then the browser checks |
| `leo-ui-critique-review` | Whole file and the screen | Same as visual critique, for product UI |
| `leo-ui-prototype-design`, `leo-canvas-spec` | Tokens and components | Prototype and spec use token names, not raw values |
