---
name: init-design
description: "Use when initializing or updating a project's DESIGN.md visual identity layer - tokens and rules extracted from real code and assets. Not for designing or reviewing a page or deck, or inventing a brand. Runs the use-case-init-design workflow."
argument-hint: <project path>
disable-model-invocation: true
---

Run the `use-case-init-design` workflow of the `visual` plugin with this argument: $ARGUMENTS

Read `workflows/use-case-init-design.yml` in that plugin's folder, taken from the harness's installed-plugin list (`claude plugin list --json`, `installPath`); never pick a version folder by searching. Load the skills its `depends_on` names, passing this argument to the one that holds the rules, then run its steps in `depends_on` order; a rules skill wins over a step that disagrees with it.

If the plugin is not installed, say that it must be (`claude plugin install visual@96-toolkit`) and stop.
