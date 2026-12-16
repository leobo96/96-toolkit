---
name: leo-design-system-harness
description: Use when running the design-system harness — headless browser checks at desktop and phone widths, scoring, failure output naming rule and file.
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

# Design-system harness

Runs on every pull request. Opens each screen headless at desktop and phone widths and runs the checks.

## Output shape

`harness/` with one check file per rule.

## Rules

- Score = share of applicable checks that pass; non-applicable checks are skipped
- A failed check names the rule, what broke, and where the rule lives
- The screen ships only when every applicable check passes

## DESIGN.md gate

Before work, run the `leo-design-md-model` gate: P0 means stop, never design on a guess. Your part: the gate itself. Run `check_design_md.py` first; a P0 or P1 fails the harness before any browser check. A deviation from a token or rule is a finding or a recorded decision, never a quiet change.
