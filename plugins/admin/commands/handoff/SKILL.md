---
name: handoff
description: Use when work is handed to a teammate — runs the use-case-handoff workflow.
disable-model-invocation: true
---

Load the skill `documentation:use-case-handoff`, passing it the argument given to this command: $ARGUMENTS

Then run the `use-case-handoff` workflow of the `documentation` plugin, as that skill says. It sits at `../../workflows/use-case-handoff.yml` from the skill's base directory.

If that skill is not available, say that the `documentation` plugin must be installed (`claude plugin install documentation@96-toolkit`) and stop.
