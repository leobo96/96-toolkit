---
name: product-discovery
description: Use when a feature request, a batch of customer asks or a "should we redesign this?" discussion needs product discovery before any spec, design or issue - runs the use-case-product-discovery workflow. Not for a redesign already decided.
argument-hint: "<the request, a thread link or a feature name> [sources...]"
disable-model-invocation: true
---

Load the skill `product-research:use-case-product-discovery`, passing it the argument given to this command: $ARGUMENTS

Then run the `use-case-product-discovery` workflow of the `product-research` plugin, as that skill says. It sits at `../../workflows/use-case-product-discovery.yml` from the skill's base directory.

If that skill is not available, say that the `product-research` plugin must be installed (`claude plugin install product-research@96-toolkit`) and stop.
