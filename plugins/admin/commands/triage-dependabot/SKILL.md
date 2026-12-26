---
name: triage-dependabot
description: Use when asked to triage open Dependabot PRs, giving one verdict per PR. Runs the use-case-triage-dependabot workflow.
argument-hint: "[PR numbers, or empty = every open Dependabot PR]"
disable-model-invocation: true
---

Load the skill `triage:use-case-triage-dependabot`, passing it the argument given to this command: $ARGUMENTS

Then run the `use-case-triage-dependabot` workflow of the `triage` plugin, as that skill says. It sits at `../../workflows/use-case-triage-dependabot.yml` from the skill's base directory.

If that skill is not available, say that the `triage` plugin must be installed (`claude plugin install triage@96-toolkit`) and stop.
