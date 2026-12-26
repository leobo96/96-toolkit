---
name: promote
description: "Use when opening or updating a promotion draft PR between long-lived branches \u2014 runs the use-case-promote workflow. Runs the use-case-promote workflow."
argument-hint: "[PR number or branch]"
disable-model-invocation: true
---

Run the `use-case-promote` workflow of the `release` plugin with this argument: $ARGUMENTS

Read `workflows/use-case-promote.yml` in that plugin's folder, taken from the harness's installed-plugin list (`claude plugin list --json`, `installPath`); never pick a version folder by searching. Load the skills its `depends_on` names, passing this argument to the one that holds the rules, then run its steps in `depends_on` order; a rules skill wins over a step that disagrees with it.

If the plugin is not installed, say that it must be (`claude plugin install release@96-toolkit`) and stop.
