---
name: monorepo-health-check
description: Use when asked to check monorepo health. Runs the use-case-monorepo-health-check workflow.
disable-model-invocation: true
---

Load the skill `dev-ex:use-case-monorepo-health-check`, passing it the argument given to this command: $ARGUMENTS

Then run the `use-case-monorepo-health-check` workflow of the `dev-ex` plugin, as that skill says. It sits at `../../workflows/use-case-monorepo-health-check.yml` from the skill's base directory.

If that skill is not available, say that the `dev-ex` plugin must be installed (`claude plugin install dev-ex@96-toolkit`) and stop.
