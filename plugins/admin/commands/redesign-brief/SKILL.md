---
name: redesign-brief
description: "Use when the redesign of an existing feature is decided and the designer needs the design brief - a presentation with the current UX audit, the constraints and, when given, the approved PRD. Not for deciding whether to build. Runs the use-case-redesign-brief workflow."
argument-hint: "<the feature> [PRD link] [sources...]"
disable-model-invocation: true
---

Run the `use-case-redesign-brief` workflow of the `product-research` plugin with this argument: $ARGUMENTS

Read `workflows/use-case-redesign-brief.yml` in that plugin's folder, taken from the harness's installed-plugin list (`claude plugin list --json`, `installPath`); never pick a version folder by searching. Load the skills its `depends_on` names, passing this argument to the one that holds the rules, then run its steps in `depends_on` order; a rules skill wins over a step that disagrees with it.

If the plugin is not installed, say that it must be (`claude plugin install product-research@96-toolkit`) and stop.
