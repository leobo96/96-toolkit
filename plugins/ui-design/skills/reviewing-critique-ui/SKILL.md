---
name: reviewing-critique-ui
description: Use when running adversarial design reviews and critiques — scores screens, flows and prototypes with an adversarial stance.
user-invocable: false
capabilities:
  inputs:
  outputs:
    - name: result
      type: string
      description: Result of the skill execution
  preconditions:
    - skill: design-repository
      reason: Checks the references record
  effects:
    - asks_user: false
      writes_outside: false
  eval:
    pass_criteria:
      - Skill completes without error
      - Output matches expected format
    timeout: 60
---

# Design reviewer critique review

**References.** A newly produced design with no recorded Mobbin and Refero references and no recorded waiver is a P0 finding (gate of the `design-repository` dependency); an audit of an existing surface is not.

Runs adversarial design reviews and critiques, scoring screens, flows and prototypes.

Scope: the interaction layer (flows, screens, prototype behavior). The look of a surface (hierarchy, color, type) is the visual critique review skill. A mockup review uses it for findings only: V comes from the visual review, and U needs an exercised prototype.

## Output shape

Deliver a critique review report with:

1. **Verdict** — Blocked, Approve with changes, or Ship it
2. **Visual score** — V as computed by `visual:reviewing-critique-visual` from the screen principles; never redefined here
3. **Findings** — P0 first, each with where, evidence, rule broken and fix
4. **Checks** — contrast, hierarchy, spacing, surface, token checks

## Rules
- **A fresh session is independent by default; spawning an extra subagent is not required for reviews.**

- Never write production code
- Never produce the design you review
- Assumes the design is wrong until proven right

## DESIGN.md gate

Before work, run the `model-designing` gate: P0 means stop, never design on a guess. Your part: the whole file and the screen. Run the gate as a cold pass, then score the screen against `rules`. A deviation from a token or rule is a finding or a recorded decision, never a quiet change.
