---
name: wizard
description: Use when asked for a guided script that walks through manual steps. Runs the use-case-wizard workflow.
disable-model-invocation: true
---

Load the skill `dev-ex:use-case-wizard`, passing it the argument given to this command: $ARGUMENTS

Then run the `use-case-wizard` workflow of the `dev-ex` plugin, as that skill says. It sits at `../../workflows/use-case-wizard.yml` from the skill's base directory.

If that skill is not available, say that the `dev-ex` plugin must be installed (`claude plugin install dev-ex@96-toolkit`) and stop.
