# Compliance checks

`scripts/check_design_md.py` runs these. P0 and P1 make it exit non-zero.

| Id | Check | Severity |
|---|---|---|
| C1 | `DESIGN.md` exists at the repo root and is not a placeholder (`[DA COMPILARE]`, `TODO`, under 30 lines) | P0 |
| C2 | Frontmatter present, closed, with `name` and `description` | P0 |
| C3 | Token groups present: `colors`, `typography`, `spacing`, `motion`, `rules` | P1 |
| C4 | `rules` lines parse as JSON with `id`, `rule`, `applies`; ids start `R-` and are unique | P1 |
| C5 | Every `<!-- design:x -->` marker has a closing marker and a non-empty table | P1 |
| C6 | The project's drift command (`design:check` script in `package.json`) passes, when present | P1 |
| C7 | No frontmatter comment carries a value (a number with px, ms, rem, em or %) | P2 |
| C8 | Body paragraphs are at most 60 words | P2 |
| C9 | With `--css <glob>`: no colour literal outside a custom-property declaration | P2 |

Reading the output: each finding is `P<n> C<n> <message>`, then a one-line verdict. A project may opt a check out only by recording the reason in its `DESIGN-CHANGELOG.md`.
