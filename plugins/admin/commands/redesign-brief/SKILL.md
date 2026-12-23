---
name: redesign-brief
description: Use when the redesign of an existing feature is decided and the designer needs the design brief - a presentation with the current UX audit, the constraints and, when given, the approved PRD. Not for deciding whether to build.
argument-hint: "<the feature> [PRD link] [sources...]"
disable-model-invocation: true
---

Load the skill `product-research:use-case-redesign-brief`, passing it the argument given to this command: $ARGUMENTS

Then run the `use-case-redesign-brief` workflow of the `product-research` plugin, as that skill says. It sits at `../../workflows/use-case-redesign-brief.yml` from the skill's base directory.

If that skill is not available, say that the `product-research` plugin must be installed (`claude plugin install product-research@96-toolkit`) and stop.
