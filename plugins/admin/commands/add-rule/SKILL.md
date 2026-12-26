---
name: add-rule
description: "Use when asked to add one rule bullet to a skill, or to turn PR review comments into rules. Runs the use-case-add-rule workflow."
argument-hint: <the rule, in one sentence>
disable-model-invocation: true
---

Run the `use-case-add-rule` workflow of the `dev-ex` plugin with this argument: $ARGUMENTS

Read `workflows/use-case-add-rule.yml` in that plugin's folder, taken from the harness's installed-plugin list (`claude plugin list --json`, `installPath`); never pick a version folder by searching. Load the skills its `depends_on` names, passing this argument to the one that holds the rules, then run its steps in `depends_on` order; a rules skill wins over a step that disagrees with it.

If the plugin is not installed, say that it must be (`claude plugin install dev-ex@96-toolkit`) and stop.
