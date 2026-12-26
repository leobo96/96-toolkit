---
name: auq
description: "Use when a pending decision or next step must be put to the user as a question instead of prose, before any write. Runs the use-case-auq workflow."
disable-model-invocation: true
---

Run the `use-case-auq` workflow of the `session` plugin with this argument: $ARGUMENTS

Read `workflows/use-case-auq.yml` in that plugin's folder, taken from the harness's installed-plugin list (`claude plugin list --json`, `installPath`); never pick a version folder by searching. Load the skills its `depends_on` names, passing this argument to the one that holds the rules, then run its steps in `depends_on` order; a rules skill wins over a step that disagrees with it.

If the plugin is not installed, say that it must be (`claude plugin install session@96-toolkit`) and stop.
