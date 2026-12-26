---
name: write-plan
description: "Use when a request needs a plan before implementation: one-line, 5-bullet or spec-first plan by task size, with go-ahead at medium and large."
argument-hint: "<the goal to plan-braining a plan for> [--size small|medium|large] [--constraints <known constraints>]"
disable-model-invocation: true
---

Load the skill `product-research:use-case-write-plan`, passing it the argument given to this command: $ARGUMENTS

Then run the `use-case-write-plan` workflow of the `product-research` plugin, as that skill says. It sits at `../../workflows/use-case-write-plan.yml` from the skill's base directory.

If that skill is not available, say that the `product-research` plugin must be installed (`claude plugin install product-research@96-toolkit`) and stop.
