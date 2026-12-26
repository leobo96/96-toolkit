---
name: triage-pr-comments
description: Use when asked to triage the comments on your own PRs and tracker issues. Runs the use-case-triage-pr-comments workflow.
argument-hint: "[repo (default: current)] [--since 14d]"
disable-model-invocation: true
---

Load the skill `triage:use-case-triage-pr-comments`, passing it the argument given to this command: $ARGUMENTS

Then run the `use-case-triage-pr-comments` workflow of the `triage` plugin, as that skill says. It sits at `../../workflows/use-case-triage-pr-comments.yml` from the skill's base directory.

If that skill is not available, say that the `triage` plugin must be installed (`claude plugin install triage@96-toolkit`) and stop.
