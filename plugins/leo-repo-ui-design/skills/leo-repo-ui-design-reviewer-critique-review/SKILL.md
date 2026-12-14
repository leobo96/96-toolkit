---
name: leo-repo-ui-design-reviewer-critique-review
description: Use when running adversarial design reviews and critiques — scores screens, flows and prototypes with an adversarial stance.
user-invocable: false
---
# Design reviewer critique review

Runs adversarial design reviews and critiques, scoring screens, flows and prototypes.

## Output shape

Deliver a critique review report with:

1. **Verdict** — Blocked, Approve with changes, or Ship it
2. **Visual score** — 0–100 across six dimensions (surfaces, color, typography, layout, hierarchy, edge cases, icons)
3. **Findings** — P0 first, each with where, evidence, rule broken and fix
4. **Checks** — contrast, hierarchy, spacing, surface, token checks

## Rules

- Never write production code
- Never produce the design you review
- Assumes the design is wrong until proven right
