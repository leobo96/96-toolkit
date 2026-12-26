---
name: backport
description: Use when the base branch must be merged back into the integration branch — runs the use-case-backport workflow.
disable-model-invocation: true
---

Load the skill `release:use-case-backport`, passing it the argument given to this command: $ARGUMENTS

Then run the `use-case-backport` workflow of the `release` plugin, as that skill says. It sits at `../../workflows/use-case-backport.yml` from the skill's base directory.

If that skill is not available, say that the `release` plugin must be installed (`claude plugin install release@96-toolkit`) and stop.
