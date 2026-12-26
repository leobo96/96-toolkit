---
name: create-tracker-issue
description: Use when authoring a tracker issue in two parts (engineer view, then agent context); tracker, key and language come from the parent issue or the repo's vocabulary, with the tracker's tools reached through the `tracker` dependency.
disable-model-invocation: true
---

Load the skill `product-research:use-case-create-tracker-issue`, passing it the argument given to this command: $ARGUMENTS

Then run the `use-case-create-tracker-issue` workflow of the `product-research` plugin, as that skill says. It sits at `../../workflows/use-case-create-tracker-issue.yml` from the skill's base directory.

If that skill is not available, say that the `product-research` plugin must be installed (`claude plugin install product-research@96-toolkit`) and stop.
