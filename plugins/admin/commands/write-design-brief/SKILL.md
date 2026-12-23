---
name: write-design-brief
description: Use when an approved PRD or requirements page must become the design brief the designer or prototype builder works from. Not for a redesign that starts from today's problems with no PRD (use-case-redesign-brief), and not for writing or changing the PRD.
argument-hint: "<PRD link or path> [sources...]"
disable-model-invocation: true
---

Load the skill `product-research:use-case-write-design-brief`, passing it the argument given to this command: $ARGUMENTS

Then run the `use-case-write-design-brief` workflow of the `product-research` plugin, as that skill says. It sits at `../../workflows/use-case-write-design-brief.yml` from the skill's base directory.

If that skill is not available, say that the `product-research` plugin must be installed (`claude plugin install product-research@96-toolkit`) and stop.
