---
name: declutter-cleanup
description: Use when asked to clean up a repo and its setup. Runs the use-case-declutter-cleanup workflow.
disable-model-invocation: true
---

Load the skill `dev-ex:use-case-declutter-cleanup`, passing it the argument given to this command: $ARGUMENTS

Then run the `use-case-declutter-cleanup` workflow of the `dev-ex` plugin, as that skill says. It sits at `../../workflows/use-case-declutter-cleanup.yml` from the skill's base directory.

If that skill is not available, say that the `dev-ex` plugin must be installed (`claude plugin install dev-ex@96-toolkit`) and stop.
