---
name: write-plan
description: "Use when a request needs a plan before implementation: one-line, 5-bullet or spec-first plan by task size, with go-ahead at medium and large. Runs the use-case-write-plan workflow."
disable-model-invocation: true
---

Run the `use-case-write-plan` workflow of the `product-research` plugin with this argument: $ARGUMENTS

Read `workflows/use-case-write-plan.yml` in that plugin's folder, taken from the harness's installed-plugin list (`claude plugin list --json`, `installPath`); never pick a version folder by searching. Load the skills its `depends_on` names, passing this argument to the one that holds the rules, then run its steps in `depends_on` order; a rules skill wins over a step that disagrees with it.

If the plugin is not installed, say that it must be (`claude plugin install product-research@96-toolkit`) and stop.
