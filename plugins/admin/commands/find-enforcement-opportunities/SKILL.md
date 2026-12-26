---
name: find-enforcement-opportunities
description: "Use when looking for skill rules that a Grit lint rule or a post-edit hook could enforce, measuring existing hits and proposing the cheapest enforcement; report only, writes nothing. Runs the use-case-find-enforcement-opportunities workflow."
disable-model-invocation: true
---

Run the `use-case-find-enforcement-opportunities` workflow of the `dev-ex` plugin with this argument: $ARGUMENTS

Read `workflows/use-case-find-enforcement-opportunities.yml` in that plugin's folder, taken from the harness's installed-plugin list (`claude plugin list --json`, `installPath`); never pick a version folder by searching. Load the skills its `depends_on` names, passing this argument to the one that holds the rules, then run its steps in `depends_on` order; a rules skill wins over a step that disagrees with it.

If the plugin is not installed, say that it must be (`claude plugin install dev-ex@96-toolkit`) and stop.
