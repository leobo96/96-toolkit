---
name: init-product
description: "Use when initializing or updating a project's PRODUCT.md context layer - audience and jobs, surfaces and modes, proof ledger, constraints, anti-goals, success signals. Runs the use-case-init-product workflow."
argument-hint: <project path>
disable-model-invocation: true
---

Run the `use-case-init-product` workflow of the `product-research` plugin with this argument: $ARGUMENTS

Read `workflows/use-case-init-product.yml` in that plugin's folder, taken from the harness's installed-plugin list (`claude plugin list --json`, `installPath`); never pick a version folder by searching. Load the skills its `depends_on` names, passing this argument to the one that holds the rules, then run its steps in `depends_on` order; a rules skill wins over a step that disagrees with it.

If the plugin is not installed, say that it must be (`claude plugin install product-research@96-toolkit`) and stop.
