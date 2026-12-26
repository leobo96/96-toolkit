---
name: create-tracker-issue
description: "Use when authoring a tracker issue in two parts (engineer view, then agent context); tracker, key and language come from the parent issue or the repo's vocabulary, with the tracker's tools reached through the `tracker` dependency. Runs the use-case-create-tracker-issue workflow."
disable-model-invocation: true
---

Run the `use-case-create-tracker-issue` workflow of the `product-research` plugin with this argument: $ARGUMENTS

Read `workflows/use-case-create-tracker-issue.yml` in that plugin's folder, taken from the harness's installed-plugin list (`claude plugin list --json`, `installPath`); never pick a version folder by searching. Load the skills its `depends_on` names, passing this argument to the one that holds the rules, then run its steps in `depends_on` order; a rules skill wins over a step that disagrees with it.

If the plugin is not installed, say that it must be (`claude plugin install product-research@96-toolkit`) and stop.
