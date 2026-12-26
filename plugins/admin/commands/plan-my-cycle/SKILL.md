---
name: plan-my-cycle
description: "Use when asked to plan the current cycle by command. Runs the use-case-plan-my-cycle workflow."
argument-hint: "[--team KEY] [--cycle active|next] [--lang it|en] [--week] [--publish]"
disable-model-invocation: true
---

Run the `use-case-plan-my-cycle` workflow of the `product-research` plugin with this argument: $ARGUMENTS `--week` plans Monday to Friday, `--lang it|en` sets the page language.

Read `workflows/use-case-plan-my-cycle.yml` in that plugin's folder, taken from the harness's installed-plugin list (`claude plugin list --json`, `installPath`); never pick a version folder by searching. Load the skills its `depends_on` names, passing this argument to the one that holds the rules, then run its steps in `depends_on` order; a rules skill wins over a step that disagrees with it.

If the plugin is not installed, say that it must be (`claude plugin install product-research@96-toolkit`) and stop.
