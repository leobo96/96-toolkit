# Parts map

Each design skill checks its own slice of the model and reports deviations by check or rule id.

| Skill | Its part of DESIGN.md | What it verifies |
|---|---|---|
| `designing-visual` | Whole file | Writes it in the model; runs the full gate before and after |
| `reviewing-critique-visual` | Whole file and the surface | Runs the gate as a cold pass; scores the surface against `rules` |
| `color-rules` | `colors`, contrast table | Every colour comes from a token; roles and dark map exist; contrast table matches |
| `typography-rules` | `typography`, type rules | Sizes, families and weights come from the scale; voice rules hold |
| `foundations-rules` | `spacing`, `rounded`, `borders`, depth rules | Spacing, radii, borders and depth follow the tokens and flat/ledger rules |
| `web-design-rules` | Rules, sections, imagery rules | Page structure and imagery follow `rules` and the sections table |
| `ui-motion-rules` | `motion`, reduced-motion rule | Durations and easing are tokens; reduced motion is honoured |
| `tokens-designing` | Frontmatter token groups | Tokens are fields, not comments; the sync and check commands exist |
| `design-system-rules` | `rules`, `responsive` | Rules are ids with one sentence; each is checkable |
| `components-designing`, `-contracts`, `-cmp-checks` | `components` | Components use only token fields; one home per component |
| `harness-designing` | Gate | Runs the checker first, then the browser checks |
| `reviewing-critique-ui` | Whole file and the screen | Same as visual critique, for product UI |
| `designing-prototype`, `spec-canvas` | Tokens and components | Prototype and spec use token names, not raw values |
