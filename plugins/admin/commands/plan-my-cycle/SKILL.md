---
name: plan-my-cycle
description: Use when running the `cycle-planning` skill by command (plan the current cycle, page in the user's language). Alias for that skill. See the skill for full rules, steps and output.
argument-hint: "[--team KEY] [--cycle active|next] [--lang it|en] [--week] [--publish]"
disable-model-invocation: true
---

Load the skill `product-research:use-case-plan-my-cycle`, passing it the argument given to this command: $ARGUMENTS

Then run the `use-case-plan-my-cycle` workflow of the `product-research` plugin, as that skill says. It sits at `../../workflows/use-case-plan-my-cycle.yml` from the skill's base directory.

If that skill is not available, say that the `product-research` plugin must be installed (`claude plugin install product-research@96-toolkit`) and stop.
