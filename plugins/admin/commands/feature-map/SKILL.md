---
name: feature-map
description: Use when asked to build or update the feature map. Runs the use-case-feature-map workflow.
disable-model-invocation: true
---

Load the skill `dev-ex:use-case-feature-map`, passing it the argument given to this command: $ARGUMENTS

Then run the `use-case-feature-map` workflow of the `dev-ex` plugin, as that skill says. It sits at `../../workflows/use-case-feature-map.yml` from the skill's base directory.

If that skill is not available, say that the `dev-ex` plugin must be installed (`claude plugin install dev-ex@96-toolkit`) and stop.
