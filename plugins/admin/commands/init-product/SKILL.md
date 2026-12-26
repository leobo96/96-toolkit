---
name: init-product
description: Use when initializing or updating a project's PRODUCT.md context layer - audience and jobs, surfaces and modes, proof ledger, constraints, anti-goals, success signals. Runs the use-case-init-product workflow.
argument-hint: <project path>
disable-model-invocation: true
---

Load the skill `product-research:use-case-init-product`, passing it the argument given to this command: $ARGUMENTS

Then run the `use-case-init-product` workflow of the `product-research` plugin, as that skill says. It sits at `../../workflows/use-case-init-product.yml` from the skill's base directory.

If that skill is not available, say that the `product-research` plugin must be installed (`claude plugin install product-research@96-toolkit`) and stop.
