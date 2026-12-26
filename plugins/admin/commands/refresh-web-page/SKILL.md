---
name: refresh-web-page
description: Use when refreshing or redesigning an existing public web page or site - landing, marketing, pricing, docs, blog, portfolio. Not for a new page, app screens, or the leobo96 personal site, which has its own refresh rules.
argument-hint: "<page source path (a URL alone is diagnosis only), and what should improve>"
disable-model-invocation: true
---

Load the skill `visual:use-case-refresh-web-page`, passing it the argument given to this command: $ARGUMENTS

Then run the `use-case-refresh-web-page` workflow of the `visual` plugin, as that skill says. It sits at `../../workflows/use-case-refresh-web-page.yml` from the skill's base directory.

If that skill is not available, say that the `visual` plugin must be installed (`claude plugin install visual@96-toolkit`) and stop.
