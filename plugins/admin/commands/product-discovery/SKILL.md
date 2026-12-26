---
name: product-discovery
description: "Use when a feature request, a batch of customer asks or a \"should we redesign this?\" discussion needs product discovery before any spec, design or issue - runs the use-case-product-discovery workflow. Not for a redesign already decided. Runs the use-case-product-discovery workflow."
argument-hint: "<the request, a thread link or a feature name> [sources...]"
disable-model-invocation: true
---

Run the `use-case-product-discovery` workflow of the `product-research` plugin with this argument: $ARGUMENTS

Read `workflows/use-case-product-discovery.yml` in that plugin's folder, taken from the harness's installed-plugin list (`claude plugin list --json`, `installPath`); never pick a version folder by searching. Load the skills its `depends_on` names, passing this argument to the one that holds the rules, then run its steps in `depends_on` order; a rules skill wins over a step that disagrees with it.

If the plugin is not installed, say that it must be (`claude plugin install product-research@96-toolkit`) and stop.
