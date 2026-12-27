# admin

## admin

# admin

Every command a person can type. Each loads the owning skill and runs its use-case workflow.

## Commands

- [`add-rule`](../../../plugins/admin/commands/add-rule/) — Use when adding one rule bullet to a skill, or turning PR review comments into rules — alias for the add-one-rule mode of the `skills-organization-adding` skill; see that skill for full rules, steps and output.
- [`auq`](../../../plugins/admin/commands/auq/) — Use when a pending decision or next step must be put to the user as a question instead of prose, before any write.
- [`audit-prompts`](../../../plugins/admin/commands/audit-prompts/) — Use when auditing session logs for prompts the user always answers the same way, or making the orchestrator ask less: finds options accepted every time, manual approvals, one-word replies and hook denials, delivers an HTML report with the findings and proposed edits. Applies nothing.
- [`backport`](../../../plugins/admin/commands/backport/) — Use when the base branch must be merged back into the integration branch — runs the use-case-backport workflow.
- [`create-tracker-issue`](../../../plugins/admin/commands/create-tracker-issue/) — Use when authoring a tracker issue in two parts (engineer view, then agent context); tracker, key and language come from the parent issue or the repo's vocabulary, with the tracker's tools reached through the `tracker` dependency.
- [`create-web-page`](../../../plugins/admin/commands/create-web-page/) — Use when building a new landing, marketing, pricing, docs, blog or portfolio page from a brief, including one with immersive scroll. Not for changing a page that exists, app screens or decks.
- [`curate-wiki`](../../../plugins/admin/commands/curate-wiki/) — Use when asked to curate or refresh a repo's LLM wiki from its raw sources. Runs the use-case-curate-wiki workflow.
- [`extract-components`](../../../plugins/admin/commands/extract-components/) — Use when extracting reusable components or ui-designer tokens from an app codebase, consolidating duplicated UI, or setting up or restructuring a component library or ui-designer system (tokens, variants, a11y, Storybook, packaging, adoption).
- [`find-enforcement-opportunities`](../../../plugins/admin/commands/find-enforcement-opportunities/) — Use when looking for skill rules that a Grit lint rule or a post-edit hook could enforce, measuring existing hits and proposing the cheapest enforcement; report only, writes nothing.
- [`init-design`](../../../plugins/admin/commands/init-design/) — Use when initializing or updating a project's DESIGN.md visual identity layer - tokens and rules extracted from real code and assets. Not for designing or reviewing a page or deck, or inventing a brand.
- [`init-product`](../../../plugins/admin/commands/init-product/) — Use when initializing or updating a project's PRODUCT.md context layer - audience and jobs, surfaces and modes, proof ledger, constraints, anti-goals, success signals. Runs the use-case-init-product workflow.
- [`write-plan`](../../../plugins/admin/commands/write-plan/) — Use when a request needs a plan before implementation: one-line, 5-bullet or spec-first plan by task size, with go-ahead at medium and large.
- [`plan-my-cycle`](../../../plugins/admin/commands/plan-my-cycle/) — Use when running the `cycle-planning` skill by command (plan the current cycle, page in the user's language). Alias for that skill. See the skill for full rules, steps and output.
- [`promote`](../../../plugins/admin/commands/promote/) — Use when opening or updating a promotion draft PR between long-lived branches — runs the use-case-promote workflow.
- [`refresh-web-page`](../../../plugins/admin/commands/refresh-web-page/) — Use when refreshing or redesigning an existing public web page or site - landing, marketing, pricing, docs, blog, portfolio. Not for a new page, app screens, or the leobo96 personal site, which has its own refresh rules.
- [`retarget-branch`](../../../plugins/admin/commands/retarget-branch/) — Use when a PR is CONFLICTING and must be rebased, or when a feature branch and its PR must move to another base — runs the use-case-retarget-branch workflow.
- [`ship`](../../../plugins/admin/commands/ship/) — Use when asked to ship or merge and clean up a PR — runs the use-case-ship workflow.
- [`triage-dependabot`](../../../plugins/admin/commands/triage-dependabot/) — Use when asked to triage open Dependabot PRs, giving one verdict per PR. Runs the use-case-triage-dependabot workflow.
- [`triage-inbox`](../../../plugins/admin/commands/triage-inbox/) — Use when asked to triage CI, error monitoring, support inbox and Linear inbox together. Opens tracker umbrella issue with 3-line TL;DR plus one table per inbox, root-causes every item, specs rest as related issues, then stops. Never implements.
- [`triage-pr-comments`](../../../plugins/admin/commands/triage-pr-comments/) — Use when asked to triage the comments on your own PRs and tracker issues. Runs the use-case-triage-pr-comments workflow.
- [`triage-sentry-nonprod`](../../../plugins/admin/commands/triage-sentry-nonprod/) — Use when listing and triaging unresolved NON-PROD error-monitoring issues. Runs the use-case-triage-sentry-nonprod workflow.
- [`triage-sentry-prod`](../../../plugins/admin/commands/triage-sentry-prod/) — Use when triaging unresolved PROD error-monitoring issues. Runs the use-case-triage-sentry-prod workflow.


---

## Plugin: `admin`

*(no skills listed)*
