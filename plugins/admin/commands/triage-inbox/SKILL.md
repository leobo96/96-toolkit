---
name: triage-inbox
description: "Use when asked to triage CI, error monitoring, support inbox and Linear inbox together. Opens tracker umbrella issue with 3-line TL;DR plus one table per inbox, root-causes every item, specs rest as related issues, then stops. Never implements. Runs the use-case-triage-inbox workflow."
argument-hint: "[--since 7d]"
disable-model-invocation: true
---

Run the `use-case-triage-inbox` workflow of the `triage` plugin with this argument: $ARGUMENTS

Read `workflows/use-case-triage-inbox.yml` in that plugin's folder, taken from the harness's installed-plugin list (`claude plugin list --json`, `installPath`); never pick a version folder by searching. Load the skills its `depends_on` names, passing this argument to the one that holds the rules, then run its steps in `depends_on` order; a rules skill wins over a step that disagrees with it.

If the plugin is not installed, say that it must be (`claude plugin install triage@96-toolkit`) and stop.
