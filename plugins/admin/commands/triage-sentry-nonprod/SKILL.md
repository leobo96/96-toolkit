---
name: triage-sentry-nonprod
description: "Use when listing and triaging unresolved NON-PROD error-monitoring issues. Runs the use-case-triage-sentry-nonprod workflow."
argument-hint: "[window in days (default 7), or stage names to keep]"
disable-model-invocation: true
---

Run the `use-case-triage-sentry-nonprod` workflow of the `triage` plugin with this argument: $ARGUMENTS

Read `workflows/use-case-triage-sentry-nonprod.yml` in that plugin's folder, taken from the harness's installed-plugin list (`claude plugin list --json`, `installPath`); never pick a version folder by searching. Load the skills its `depends_on` names, passing this argument to the one that holds the rules, then run its steps in `depends_on` order; a rules skill wins over a step that disagrees with it.

If the plugin is not installed, say that it must be (`claude plugin install triage@96-toolkit`) and stop.
