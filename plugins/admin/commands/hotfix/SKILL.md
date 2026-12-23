---
name: hotfix
description: Use when a fix must reach production without waiting for the next integration-to-base promotion — runs the use-case-hotfix workflow.
disable-model-invocation: true
---

Load the skill `release:hotfix`, passing it the argument given to this command: $ARGUMENTS

Then run the `use-case-hotfix` workflow of the `release` plugin, as that skill says. It sits at `../../workflows/use-case-hotfix.yml` from the skill's base directory.

If that skill is not available, say that the `release` plugin must be installed (`claude plugin install release@96-toolkit`) and stop.
