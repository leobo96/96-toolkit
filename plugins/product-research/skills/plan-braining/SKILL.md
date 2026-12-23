---
name: plan-braining
description: Use when a request needs a plan before implementation — the toolkit parallel of the superpowers plugin `plan-braining` skill. Alias for the `plan` skill in `product-research`; see that skill for full rules, steps and output.
argument-hint: "<the goal to plan-braining a plan for> [--size small|medium|large] [--constraints <known constraints>]"
user-invocable: false
capabilities:
  inputs:
    - name: goal
      type: string
      required: true
      description: The problem or goal to plan-braining a plan for
    - name: size
      type: string
      required: false
      description: Task size — small, medium, or large. Small = one-line plan and proceed; medium = 5-bullet plan then wait for go-ahead; large = spec first, then writing plans parallel, then wait for go-ahead.
    - name: constraints
      type: string
      required: false
      description: Known constraints (budget, timeline, tech, users)
  outputs:
    - name: result
      type: string
      description: A plan sized to the task, with go-ahead status when required
  preconditions:
    - skill: use-case-plan
      reason: References plan in skill body
  effects:
    - asks_user: true
      writes_outside: false
  eval:
    pass_criteria:
      - Skill completes without error
      - Output matches expected format
    timeout: 60
---

Alias for `plan`. Sizes the task (small → one-line plan, proceed; medium → 5-bullet plan, wait for go-ahead; large → spec first, then writing plans in parallel, wait for go-ahead) and asks once with ask-user before any implementation at medium or large. Pass `--size` to override the size; otherwise the command infers it from the goal.
