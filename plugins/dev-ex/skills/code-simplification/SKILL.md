---
name: code-simplification
description: Use when simplifying code for clarity without changing behavior.
user-invocable: false
capabilities:
  inputs:
  outputs:
    - name: result
      type: string
      description: Result of the simplification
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

# Code simplification

Simplifies code by reducing complexity while preserving exact behavior. The goal is not fewer lines — it is code that is easier to read, understand, modify, and debug. Every simplification must pass: would a new team member understand this faster than the original?

## Principles

- Preserve behavior exactly — all inputs, outputs, side effects, and error behavior remain identical
- Follow project conventions — match neighboring code style, naming, and error handling
- Prefer clarity over cleverness — explicit code beats compact code that requires a mental pause
- Maintain balance — avoid over-simplification, inlining helpers that give concepts a name
- Scope to what changed — default to simplifying recently modified code only

## Process

1. Understand before touching (Chesterton's Fence): know what the code does, who calls it, and why it was written that way
2. Identify simplification opportunities: deep nesting, long functions, nested ternaries, boolean flags, repeated conditionals, generic names, dead code, unnecessary abstractions
3. Apply changes incrementally — one simplification at a time, run tests after each
4. Verify the result — simpler version is genuinely easier to understand, diff is clean and reviewable

## Red flags

- Simplification that requires modifying tests to pass (behavior likely changed)
- Removing error handling because it "makes the code cleaner"
- Simplifying code you do not fully understand
- Batching many simplifications into one large hard-to-review commit
