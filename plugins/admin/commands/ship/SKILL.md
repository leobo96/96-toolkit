---
name: ship
description: Use when asked to ship or merge and clean up a PR — runs the use-case-ship workflow.
argument-hint: "[PR number, or empty = infer from current branch]"
disable-model-invocation: true
---

Load the skill `release:use-case-ship`, passing it the argument given to this command: $ARGUMENTS

Then run the `use-case-ship` workflow of the `release` plugin, as that skill says. It sits at `../../workflows/use-case-ship.yml` from the skill's base directory.

If that skill is not available, say that the `release` plugin must be installed (`claude plugin install release@96-toolkit`) and stop.
