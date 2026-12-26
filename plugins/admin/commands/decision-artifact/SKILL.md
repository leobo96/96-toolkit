---
name: decision-artifact
description: Use when decisions are to be collected on an artifact page — runs the use-case-decision-artifact workflow.
disable-model-invocation: true
---

Load the skill `documentation:use-case-decision-artifact`, passing it the argument given to this command: $ARGUMENTS

Then run the `use-case-decision-artifact` workflow of the `documentation` plugin, as that skill says. It sits at `../../workflows/use-case-decision-artifact.yml` from the skill's base directory.

If that skill is not available, say that the `documentation` plugin must be installed (`claude plugin install documentation@96-toolkit`) and stop.
