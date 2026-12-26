---
name: extract-components
description: "Use when extracting reusable components or ui-designer tokens from an app codebase, consolidating duplicated UI, or setting up or restructuring a component library or ui-designer system (tokens, variants, a11y, Storybook, packaging, adoption). Runs the use-case-extract-components workflow."
disable-model-invocation: true
---

Run the `use-case-extract-components` workflow of the `engineering` plugin with this argument: $ARGUMENTS

Read `workflows/use-case-extract-components.yml` in that plugin's folder, taken from the harness's installed-plugin list (`claude plugin list --json`, `installPath`); never pick a version folder by searching. Load the skills its `depends_on` names, passing this argument to the one that holds the rules, then run its steps in `depends_on` order; a rules skill wins over a step that disagrees with it.

If the plugin is not installed, say that it must be (`claude plugin install engineering@96-toolkit`) and stop.
