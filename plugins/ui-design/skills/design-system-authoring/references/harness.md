# Design-system harness

Runs on every pull request. Opens each screen headless at desktop and phone widths and runs the checks.

## Output shape

`harness/` with one check file per rule.

## Rules

- Score = share of applicable checks that pass; non-applicable checks are skipped
- A failed check names the rule, what broke, and where the rule lives
- The screen ships only when every applicable check passes

## DESIGN.md gate

Your part: the gate itself. Run `check_design_md.py` first; a P0 or P1 fails the harness before any browser check.
