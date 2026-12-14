---
name: leo-repo-ui-design-design-system-harness
description: Use when running the design-system harness — headless browser checks at desktop and phone widths, scoring, failure output naming rule and file.
user-invocable: false
---
# Design-system harness

Runs on every pull request. Opens each screen headless at desktop and phone widths and runs the checks.

## Output shape

`harness/` with one check file per rule.

## Rules

- Score = share of applicable checks that pass; non-applicable checks are skipped
- A failed check names the rule, what broke, and where the rule lives
- The screen ships only when every applicable check passes
