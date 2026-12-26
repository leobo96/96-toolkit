---
name: resume-e2e-audit
description: "Use when asked to resume an e2e spec audit. Runs the use-case-resume-e2e-audit workflow."
disable-model-invocation: true
---

Run the `use-case-resume-e2e-audit` workflow of the `qa` plugin with this argument: $ARGUMENTS

Read `workflows/use-case-resume-e2e-audit.yml` in that plugin's folder, taken from the harness's installed-plugin list (`claude plugin list --json`, `installPath`); never pick a version folder by searching. Load the skills its `depends_on` names, passing this argument to the one that holds the rules, then run its steps in `depends_on` order; a rules skill wins over a step that disagrees with it.

If the plugin is not installed, say that it must be (`claude plugin install qa@96-toolkit`) and stop.
