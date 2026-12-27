---
name: bugfix
description: "Use when something behaves wrong and must be fixed or investigated: reproduce, find the root cause, fix it there and verify. Runs the use-case-bugfix workflow."
disable-model-invocation: true
---

Run the `use-case-bugfix` workflow of the `delivery` plugin with this argument: $ARGUMENTS

Read `workflows/use-case-bugfix.yml` in that plugin's folder, taken from the harness's installed-plugin list (`claude plugin list --json`, `installPath`); never pick a version folder by searching. Load the skills its `depends_on` names, passing this argument to the one that holds the rules, then run its steps in `depends_on` order; a rules skill wins over a step that disagrees with it.

If the plugin is not installed, say that it must be (`claude plugin install delivery@96-toolkit`) and stop.
