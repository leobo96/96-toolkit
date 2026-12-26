---
name: ship
description: "Use when asked to ship or merge and clean up a PR \u2014 runs the use-case-ship workflow. Runs the use-case-ship workflow."
argument-hint: "[PR number or branch]"
disable-model-invocation: true
---

Run the `use-case-ship` workflow of the `release` plugin with this argument: $ARGUMENTS

Read `workflows/use-case-ship.yml` in that plugin's folder, taken from the harness's installed-plugin list (`claude plugin list --json`, `installPath`); never pick a version folder by searching. Load the skills its `depends_on` names, passing this argument to the one that holds the rules, then run its steps in `depends_on` order; a rules skill wins over a step that disagrees with it.

If the plugin is not installed, say that it must be (`claude plugin install release@96-toolkit`) and stop.
