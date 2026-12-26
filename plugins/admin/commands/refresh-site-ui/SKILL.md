---
name: refresh-site-ui
description: "Use when the personal site UI is to be refreshed \u2014 runs the use-case-refresh-site-ui workflow. Runs the use-case-refresh-site-ui workflow."
disable-model-invocation: true
---

Run the `use-case-refresh-site-ui` workflow of the `visual` plugin with this argument: $ARGUMENTS

Read `workflows/use-case-refresh-site-ui.yml` in that plugin's folder, taken from the harness's installed-plugin list (`claude plugin list --json`, `installPath`); never pick a version folder by searching. Load the skills its `depends_on` names, passing this argument to the one that holds the rules, then run its steps in `depends_on` order; a rules skill wins over a step that disagrees with it.

If the plugin is not installed, say that it must be (`claude plugin install visual@96-toolkit`) and stop.
