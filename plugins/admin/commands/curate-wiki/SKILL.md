---
name: curate-wiki
description: "Use when asked to curate or refresh a repo's LLM wiki from its raw sources. Runs the use-case-curate-wiki workflow."
disable-model-invocation: true
---

Run the `use-case-curate-wiki` workflow of the `documentation` plugin with this argument: $ARGUMENTS

Read `workflows/use-case-curate-wiki.yml` in that plugin's folder, taken from the harness's installed-plugin list (`claude plugin list --json`, `installPath`); never pick a version folder by searching. Load the skills its `depends_on` names, passing this argument to the one that holds the rules, then run its steps in `depends_on` order; a rules skill wins over a step that disagrees with it.

If the plugin is not installed, say that it must be (`claude plugin install documentation@96-toolkit`) and stop.
