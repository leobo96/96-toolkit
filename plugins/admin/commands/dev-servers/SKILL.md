---
name: dev-servers
description: "Use when asked to start the dev servers or Storybook. Runs the use-case-dev-servers workflow."
disable-model-invocation: true
---

Run the `use-case-dev-servers` workflow of the `dev-ex` plugin with this argument: $ARGUMENTS

Read `workflows/use-case-dev-servers.yml` in that plugin's folder, taken from the harness's installed-plugin list (`claude plugin list --json`, `installPath`); never pick a version folder by searching. Load the skills its `depends_on` names, passing this argument to the one that holds the rules, then run its steps in `depends_on` order; a rules skill wins over a step that disagrees with it.

If the plugin is not installed, say that it must be (`claude plugin install dev-ex@96-toolkit`) and stop.
