---
name: leo-design-md-model
description: Use when a design or UI task needs the DESIGN.md model - to check that DESIGN.md exists and follows the model, to write or restructure one, or to verify a surface or stylesheet against its tokens and rules.
allowed-tools: ''
user-invocable: false
capabilities:
  inputs:
  outputs:
    - name: result
      type: string
      description: Result of the skill execution
  preconditions:
  effects:
    - asks_user: false
      writes_outside: false
  eval:
    pass_criteria:
      - Skill completes without error
      - Output matches expected format
    timeout: 60
---

# DESIGN.md model

The one definition of how a project's `DESIGN.md` is shaped, and the check every design skill runs for its part. Visual and UI skills point here instead of restating it.

## The model

- **One file at the repo root**, YAML frontmatter plus a short body. Humans scan the body, tools read the frontmatter.
- **Values are fields, never comments.** Token groups: `colors` (light, dark, roles), `typography`, `rounded`, `spacing`, `breakpoints`, `motion`, `borders`, `components`. References look like `{group.key}`. A comment may explain, never carry a value.
- **Rules are data.** A `rules` list, one JSON object per line with `id` (`R-<slug>`, unique, stable), `rule` (one sentence) and `applies`. A `responsive` list holds `at` and `change`.
- **Tables for sets of values**, prose only for a rule or a reason. No paragraph over 3 lines or about 60 words.
- **One home per component.** Rationale and dated decisions go to `DESIGN-CHANGELOG.md`, long history to an archive file.
- **Generated tables** sit between `<!-- design:<name> -->` markers and are rebuilt from the frontmatter by the project's sync command; a check command fails on drift. The stylesheet wins over the file where they differ.
- **Body order:** where-to-find table, Rules (Do's and Don'ts), Colors, Typography, Layout, Components, depth and shape.

Layout, field names and a skeleton: `references/model.md`.

## Existence and compliance gate

Run this before design work and again before declaring it done:

```
python3 <skill-folder>/scripts/check_design_md.py <repo-root> [--css <glob>]
```

It prints findings P0-P3 and exits non-zero on any P0 or P1. Check list and severities: `references/checks.md`.

- **Missing or placeholder file (P0):** stop and route to the designer to build it in this model. Never design on a guess.
- **Present but off-model (P1/P2):** report each finding by check id. Fix them first when the task is about DESIGN.md; otherwise record them and continue only on the part you own.
- **Your part only.** Each skill verifies the slice in `references/parts-map.md`, not the whole file.

## Compliance of work against the file

- A value used in a stylesheet or component must come from a token. A raw colour, size or duration with no token is a finding; fix the code or add the token to `DESIGN.md` in the same change.
- A new rule or token is added to `DESIGN.md` first (frontmatter, then sync), never only to the code.
- A change that breaks a rule (`R-...`) needs an explicit decision recorded in `DESIGN-CHANGELOG.md`; do not quietly drift.

## Migrating a stylesheet

When a task moves component CSS into Tailwind v4 utilities over `DESIGN.md` tokens, follow `references/tailwind-migration.md`: layer the old file below the utilities, migrate in verified stages, delete as you go.

## Guard rails

- This skill reads and checks. Writing `DESIGN.md` belongs to `leo-visual-design`; writing code to the coder.
- Never self-certify: the review of a `DESIGN.md` you wrote runs in a fresh session.

## Deeper references

- `references/model.md`: skeleton, field names, marker syntax.
- `references/checks.md`: the numbered checks and severities.
- `references/parts-map.md`: which skill checks which slice.
- `references/tailwind-migration.md`: moving a hand-written stylesheet to Tailwind v4 tokens (method, verification harness, traps, type roles).
