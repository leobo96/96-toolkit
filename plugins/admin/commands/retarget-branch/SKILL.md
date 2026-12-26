---
name: retarget-branch
description: Use when a PR is CONFLICTING and must be rebased, or when a feature branch and its PR must move to another base — runs the use-case-retarget-branch workflow.
disable-model-invocation: true
---

Load the skill `release:use-case-retarget-branch`, passing it the argument given to this command: $ARGUMENTS

Then run the `use-case-retarget-branch` workflow of the `release` plugin, as that skill says. It sits at `../../workflows/use-case-retarget-branch.yml` from the skill's base directory.

If that skill is not available, say that the `release` plugin must be installed (`claude plugin install release@96-toolkit`) and stop.
