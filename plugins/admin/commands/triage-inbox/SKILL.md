---
name: triage-inbox
description: Use when asked to triage CI, error monitoring, support inbox and Linear inbox together. Opens tracker umbrella issue with 3-line TL;DR plus one table per inbox, root-causes every item, specs rest as related issues, then stops. Never implements.
argument-hint: "[--since 7d]"
disable-model-invocation: true
---

Load the skill `triage:use-case-triage-inbox`, passing it the argument given to this command: $ARGUMENTS

Then run the `use-case-triage-inbox` workflow of the `triage` plugin, as that skill says. It sits at `../../workflows/use-case-triage-inbox.yml` from the skill's base directory.

If that skill is not available, say that the `triage` plugin must be installed (`claude plugin install triage@96-toolkit`) and stop.
