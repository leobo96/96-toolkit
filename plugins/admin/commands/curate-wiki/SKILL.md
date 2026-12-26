---
name: curate-wiki
description: Use when asked to curate or refresh a repo's LLM wiki from its raw sources. Runs the use-case-curate-wiki workflow.
disable-model-invocation: true
---

Load the skill `documentation:use-case-curate-wiki`, passing it the argument given to this command: $ARGUMENTS

Then run the `use-case-curate-wiki` workflow of the `documentation` plugin, as that skill says. It sits at `../../workflows/use-case-curate-wiki.yml` from the skill's base directory.

If that skill is not available, say that the `documentation` plugin must be installed (`claude plugin install documentation@96-toolkit`) and stop.
