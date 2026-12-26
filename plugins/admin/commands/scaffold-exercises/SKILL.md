---
name: scaffold-exercises
description: Use when asked to scaffold exercise folders. Runs the use-case-scaffold-exercises workflow.
disable-model-invocation: true
---

Load the skill `dev-ex:use-case-scaffold-exercises`, passing it the argument given to this command: $ARGUMENTS

Then run the `use-case-scaffold-exercises` workflow of the `dev-ex` plugin, as that skill says. It sits at `../../workflows/use-case-scaffold-exercises.yml` from the skill's base directory.

If that skill is not available, say that the `dev-ex` plugin must be installed (`claude plugin install dev-ex@96-toolkit`) and stop.
