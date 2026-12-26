---
name: create-web-page
description: Use when building a new landing, marketing, pricing, docs, blog or portfolio page from a brief, including one with immersive scroll. Not for changing a page that exists, app screens or decks.
argument-hint: "<the page to build, its audience and action>"
disable-model-invocation: true
---

Load the skill `visual:use-case-create-web-page`, passing it the argument given to this command: $ARGUMENTS

Then run the `use-case-create-web-page` workflow of the `visual` plugin, as that skill says. It sits at `../../workflows/use-case-create-web-page.yml` from the skill's base directory.

If that skill is not available, say that the `visual` plugin must be installed (`claude plugin install visual@96-toolkit`) and stop.
