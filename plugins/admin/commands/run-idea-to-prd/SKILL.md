---
name: run-idea-to-prd
description: "Use when a marketing or product idea must become a spec and a PRD page with a decisions tab. Runs the use-case-run-idea-to-prd workflow."
disable-model-invocation: true
---

Run the `use-case-run-idea-to-prd` workflow of the `product-research` plugin with this argument: $ARGUMENTS

Read `workflows/use-case-run-idea-to-prd.yml` in that plugin's folder, taken from the harness's installed-plugin list (`claude plugin list --json`, `installPath`); never pick a version folder by searching. Load the skills its `depends_on` names, passing this argument to the one that holds the rules, then run its steps in `depends_on` order; a rules skill wins over a step that disagrees with it.

If the plugin is not installed, say that it must be (`claude plugin install product-research@96-toolkit`) and stop.
