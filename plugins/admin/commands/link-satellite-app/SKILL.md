---
name: link-satellite-app
description: "Use when a new satellite app must be wired to the main app in every stage. Runs the use-case-link-satellite-app workflow."
disable-model-invocation: true
---

Run the `use-case-link-satellite-app` workflow of the `platform` plugin with this argument: $ARGUMENTS

Read `workflows/use-case-link-satellite-app.yml` in that plugin's folder, taken from the harness's installed-plugin list (`claude plugin list --json`, `installPath`); never pick a version folder by searching. Load the skills its `depends_on` names, passing this argument to the one that holds the rules, then run its steps in `depends_on` order; a rules skill wins over a step that disagrees with it.

If the plugin is not installed, say that it must be (`claude plugin install platform@96-toolkit`) and stop.
