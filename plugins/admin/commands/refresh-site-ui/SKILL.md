---
name: refresh-site-ui
description: Use when the personal site UI is to be refreshed — runs the use-case-refresh-site-ui workflow.
disable-model-invocation: true
---

Load the skill `visual:use-case-refresh-site-ui`, passing it the argument given to this command: $ARGUMENTS

Then run the `use-case-refresh-site-ui` workflow of the `visual` plugin, as that skill says. It sits at `../../workflows/use-case-refresh-site-ui.yml` from the skill's base directory.

If that skill is not available, say that the `visual` plugin must be installed (`claude plugin install visual@96-toolkit`) and stop.
