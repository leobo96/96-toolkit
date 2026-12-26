---
name: init-design
description: Use when initializing or updating a project's DESIGN.md visual identity layer - tokens and rules extracted from real code and assets. Not for designing or reviewing a page or deck, or inventing a brand.
argument-hint: <project path>
disable-model-invocation: true
---

Load the skill `visual:use-case-init-design`, passing it the argument given to this command: $ARGUMENTS

Then run the `use-case-init-design` workflow of the `visual` plugin, as that skill says. It sits at `../../workflows/use-case-init-design.yml` from the skill's base directory.

If that skill is not available, say that the `visual` plugin must be installed (`claude plugin install visual@96-toolkit`) and stop.
