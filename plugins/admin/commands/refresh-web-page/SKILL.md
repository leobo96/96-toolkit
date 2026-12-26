---
name: refresh-web-page
description: "Use when refreshing or redesigning an existing public web page or site - landing, marketing, pricing, docs, blog, portfolio. Not for a new page, app screens, or the leobo96 personal site, which has its own refresh rules. Runs the use-case-refresh-web-page workflow."
argument-hint: <page source path (a URL alone is diagnosis only), and what should improve>
disable-model-invocation: true
---

Run the `use-case-refresh-web-page` workflow of the `visual` plugin with this argument: $ARGUMENTS

Read `workflows/use-case-refresh-web-page.yml` in that plugin's folder, taken from the harness's installed-plugin list (`claude plugin list --json`, `installPath`); never pick a version folder by searching. Load the skills its `depends_on` names, passing this argument to the one that holds the rules, then run its steps in `depends_on` order; a rules skill wins over a step that disagrees with it.

If the plugin is not installed, say that it must be (`claude plugin install visual@96-toolkit`) and stop.
