---
name: triage-sentry-prod
description: Use when triaging unresolved PROD error-monitoring issues. Runs the use-case-triage-sentry-prod workflow.
argument-hint: "[error-monitoring issue ids, or empty = the findings in this conversation]"
disable-model-invocation: true
---

Load the skill `triage:use-case-triage-sentry-prod`, passing it the argument given to this command: $ARGUMENTS

Then run the `use-case-triage-sentry-prod` workflow of the `triage` plugin, as that skill says. It sits at `../../workflows/use-case-triage-sentry-prod.yml` from the skill's base directory.

If that skill is not available, say that the `triage` plugin must be installed (`claude plugin install triage@96-toolkit`) and stop.
