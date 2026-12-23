---
name: plan
description: "Use when a request needs a plan before implementation: one-line, 5-bullet or spec-first plan by task size, with go-ahead at medium and large."
argument-hint: "<the goal to plan-braining a plan for> [--size small|medium|large] [--constraints <known constraints>]"
disable-model-invocation: true
---

Read `../../workflows/use-case-plan.yml` (relative to this command's folder) and run its steps in `depends_on` order, with the argument given to this command as input. The rules for those steps are in `../../skills/plan-braining/SKILL.md`: read that file and follow it. If the workflow and those rules disagree, the rules win.
