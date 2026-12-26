---
name: create-slides-artifact
description: Use when a slide deck artifact is wanted — runs the use-case-create-slides-artifact workflow.
disable-model-invocation: true
---

Load the skill `documentation:use-case-create-slides-artifact`, passing it the argument given to this command: $ARGUMENTS

Then run the `use-case-create-slides-artifact` workflow of the `documentation` plugin, as that skill says. It sits at `../../workflows/use-case-create-slides-artifact.yml` from the skill's base directory.

If that skill is not available, say that the `documentation` plugin must be installed (`claude plugin install documentation@96-toolkit`) and stop.
