---
name: audit-prompts
description: "Use when auditing session logs for prompts the user always answers the same way, or making the orchestrator ask less: finds options accepted every time, manual approvals, one-word replies and hook denials, delivers an HTML report with the findings and proposed edits. Applies nothing."
disable-model-invocation: true
---

Load the skill `dev-ex:use-case-audit-prompts`, passing it the argument given to this command: $ARGUMENTS

Then run the `use-case-audit-prompts` workflow of the `dev-ex` plugin, as that skill says. It sits at `../../workflows/use-case-audit-prompts.yml` from the skill's base directory.

If that skill is not available, say that the `dev-ex` plugin must be installed (`claude plugin install dev-ex@96-toolkit`) and stop.
