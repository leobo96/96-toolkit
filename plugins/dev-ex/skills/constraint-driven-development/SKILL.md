---
name: constraint-driven-development
description: Use when establishing a written quality bar with numbers and enforcing it mechanically.
user-invocable: false
capabilities:
  inputs:
  outputs:
    - name: result
      type: string
      description: Result of setting up constraints
  preconditions:
  effects:
    - asks_user: true
      writes_outside: false
  eval:
    pass_criteria:
      - Skill completes without error
      - Output matches expected format
    timeout: 120
---

# Constraint-driven development

Produces a written record of this project's quality bar — with numbers — that outlives the conversation and can be checked mechanically. Spec-driven development says what to build; test-driven development proves it works; constraint-driven development defines what "good enough to ship" means before anyone argues about it in a pull request.

## When to use

- Starting a project or significant feature and no quality bar is written down
- Asked to set up constraints, add quality gates, or define standards
- An agent is producing volume nobody reads line by line
- Coverage, performance, or accessibility numbers get argued per-PR instead of decided once

## Process

1. Detect before you ask: read package.json, test config, linter config, CI, and agent harness files; report what you found, then ask only what remains
2. Ask four questions, each with a default: which dimensions to enforce, block vs warn on failure, target numbers or measure-and-hold, slowest tolerable check
3. Write CONSTRAINTS.md at the repo root: floor (always enforced), enforced dimensions with numbers, measured-not-yet-enforced metrics, exceptions with owner and expiry
4. Install what each dimension needs — a dimension with a number and no command behind it is an aspiration, not a constraint
5. Add one line to AGENTS.md/CLAUDE.md: read CONSTRAINTS.md before writing code; do not weaken it to make a change pass

## Red flags

- A dimension written into CONSTRAINTS.md with a number but no tool behind it
- A constraint changed in the same commit as the feature that was failing it
- An exception with no owner or an expiry more than a year out
- The agent proposing to relax a threshold instead of fixing the code
