---
name: promote
description: Use when opening or updating a promotion draft PR between long-lived branches — runs the use-case-promote workflow.
argument-hint: '[integration | merged]   (default: base to release)'
disable-model-invocation: true
---

Load the skill `release:use-case-promote`, passing it the argument given to this command: $ARGUMENTS

Then run the `use-case-promote` workflow of the `release` plugin, as that skill says. It sits at `../../workflows/use-case-promote.yml` from the skill's base directory.

If that skill is not available, say that the `release` plugin must be installed (`claude plugin install release@96-toolkit`) and stop.
