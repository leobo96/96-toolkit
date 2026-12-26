---
name: triage-sentry-nonprod
description: Use when listing and triaging unresolved NON-PROD error-monitoring issues. Runs the use-case-triage-sentry-nonprod workflow.
argument-hint: "[window in days (default 7), or stage names to keep]"
disable-model-invocation: true
---

Load the skill `triage:use-case-triage-sentry-nonprod`, passing it the argument given to this command: $ARGUMENTS

Then run the `use-case-triage-sentry-nonprod` workflow of the `triage` plugin, as that skill says. It sits at `../../workflows/use-case-triage-sentry-nonprod.yml` from the skill's base directory.

If that skill is not available, say that the `triage` plugin must be installed (`claude plugin install triage@96-toolkit`) and stop.
