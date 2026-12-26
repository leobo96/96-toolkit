---
name: create-web-page
description: "Use when building a new landing, marketing, pricing, docs, blog or portfolio page from a brief, including one with immersive scroll. Not for changing a page that exists, app screens or decks. Runs the use-case-create-web-page workflow."
argument-hint: <the page to build, its audience and action>
disable-model-invocation: true
---

Run the `use-case-create-web-page` workflow of the `visual` plugin with this argument: $ARGUMENTS

Read `workflows/use-case-create-web-page.yml` in that plugin's folder, taken from the harness's installed-plugin list (`claude plugin list --json`, `installPath`); never pick a version folder by searching. Load the skills its `depends_on` names, passing this argument to the one that holds the rules, then run its steps in `depends_on` order; a rules skill wins over a step that disagrees with it.

If the plugin is not installed, say that it must be (`claude plugin install visual@96-toolkit`) and stop.
