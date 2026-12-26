---
name: plan-braining
description: "Use when a request needs a plan before implementation: one-line, 5-bullet or spec-first plan by task size, with go-ahead at medium and large."
user-invocable: false
argument-hint: "<the goal to plan-braining a plan for> [--size small|medium|large] [--constraints <known constraints>]"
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
    - skill: use-case-write-plan
      reason: References write-plan in skill body
  effects:
    - asks_user: true
      writes_outside: false
  eval:
    pass_criteria:
      - Skill completes without error
      - Output matches expected format
    timeout: 60
---

Asked to do this task itself (not loaded only for its rules): run `../../workflows/use-case-write-plan.yml` (from this skill's folder) in `depends_on` order. These rules govern its steps and win on a conflict; a step naming this skill, or an alias of it, means these rules, so do not load it again.

# Plan

One planning skill for every task size. It decides *what* to build and *how* to ship it, then waits for the user's go-ahead when the size requires it.

## Size-based dispatch

When the change has already been sized by the routing-doing rules, the size follows its tier (S small, M medium, L large) and its go-ahead rule replaces the Go-ahead column below.

| Size | When | Plan form | Go-ahead |
|---|---|---|---|
| **small** | typo, copy, constant, wiring, mechanical rename, one-file edit, exact edit known | one-line plan (what changes, which file) | none — proceed |
| **medium** | one module/package, known approach, no open design question | 5-bullet plan | wait for go-ahead |
| **large** | open design question, multiple modules, schema/persisted shape change | spec first, then writing plans parallel | wait for go-ahead |

## Process

### 1. Read the size and goal
If the size is unclear, ask once with ask-user (one topic per round, recommended option first). Confirm the goal and any constraints.

### 2. Small task — one-line plan, proceed
State the change in one line (which file, what changes). No go-ahead needed. Output the plan and mark it ready to implement.

### 3. Medium task — 5-bullet plan, wait for go-ahead
Write the plan as five bullets:
- **Scope:** what is in and what is explicitly out.
- **Architecture + one alternative:** the chosen shape and the one alternative considered (and why rejected).
- **Behavior change:** what the user sees differently.
- **Tests:** the specs to write or change (static first, one layer per behavior).
- **PR split:** how the work ships (one PR, or sub-PRs under an umbrella).

Ask once with ask-user (options: go, change the plan). Do not implement until the user says go.

### 4. Large task — spec first, then writing plans parallel, wait for go-ahead
If no spec exists yet, create it from the goal (user-visible behavior, acceptance criteria, open decisions). Then write the plan from the spec (as in step 3). Ask once with ask-user before implementing.

## Constraints

- No implementation from this skill. It only plans (and, for large tasks, specs).
- One package or module per plan; split larger work into one plan per package.
- Keep output under a screen: bullets are short, ranking is a compact table.
- Output language: English unless the repo's `Issue language` key says otherwise.
- Never spawn a reviewer for your own plan — review is the controller's job and runs after your report.

`--size` overrides the size; otherwise infer it from the goal.
