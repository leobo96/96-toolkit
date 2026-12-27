---
name: create-feature
description: "Use when a new capability must be delivered end to end: spec, prototype, plan, implementation, review, sign-off and ship. Runs the use-case-create-feature workflow."
disable-model-invocation: true
---

Run the `use-case-create-feature` workflow of the `delivery` plugin with this argument: $ARGUMENTS

Read `workflows/use-case-create-feature.yml` in that plugin's folder, taken from the harness's installed-plugin list (`claude plugin list --json`, `installPath`); never pick a version folder by searching. Load the skills its `depends_on` names, passing this argument to the one that holds the rules, then run its steps in `depends_on` order; a rules skill wins over a step that disagrees with it.

If the plugin is not installed, say that it must be (`claude plugin install delivery@96-toolkit`) and stop.
