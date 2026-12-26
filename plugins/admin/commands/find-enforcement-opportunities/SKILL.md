---
name: find-enforcement-opportunities
description: Use when looking for skill rules that a Grit lint rule or a post-edit hook could enforce, measuring existing hits and proposing the cheapest enforcement; report only, writes nothing.
argument-hint: '[skill name | "all"]'
disable-model-invocation: true
---

Load the skill `dev-ex:use-case-find-enforcement-opportunities`, passing it the argument given to this command: $ARGUMENTS

Then run the `use-case-find-enforcement-opportunities` workflow of the `dev-ex` plugin, as that skill says. It sits at `../../workflows/use-case-find-enforcement-opportunities.yml` from the skill's base directory.

If that skill is not available, say that the `dev-ex` plugin must be installed (`claude plugin install dev-ex@96-toolkit`) and stop.
