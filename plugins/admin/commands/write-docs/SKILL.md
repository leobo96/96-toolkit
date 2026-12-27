---
name: write-docs
description: "Use when a change, decision or feature must be documented and saved as source of truth. Runs the use-case-write-docs workflow."
disable-model-invocation: true
---

Run the `use-case-write-docs` workflow of the `documentation` plugin with this argument: $ARGUMENTS

Read `workflows/use-case-write-docs.yml` in that plugin's folder, taken from the harness's installed-plugin list (`claude plugin list --json`, `installPath`); never pick a version folder by searching. Load the skills its `depends_on` names, passing this argument to the one that holds the rules, then run its steps in `depends_on` order; a rules skill wins over a step that disagrees with it.

If the plugin is not installed, say that it must be (`claude plugin install documentation@96-toolkit`) and stop.
