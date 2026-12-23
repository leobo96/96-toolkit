# admin

Every command a person can type. Each loads the owning skill and runs its use-case workflow.

## Commands

- [`add-rule`](commands/add-rule/) — Use when adding one rule bullet to a skill, or turning PR review comments into rules — alias for the add-one-rule mode of the `skills-organization-adding` skill; see that skill for full rules, steps and output.
- [`add-skills`](commands/add-skills/) — Use when new knowledge enters the organization — placing skills in their owning plugin and agents, folding a rule corpus into references, extracting from an external package, or adding one rule bullet to a skill (including PR review comments into rules).
- [`adopt-skills-library`](commands/adopt-skills-library/) — Use when adopting capabilities from an external skills library into a target repo — inventory the target, fetch the external SKILL.md files, gap-analyze covered vs missing, fold behavioral iron laws into agent behavior rules, register any new skills, regenerate the index and run the test suite
- [`ask-questions`](commands/ask-questions/) — Use when a pending decision or next step must be put to the user as a question instead of prose, before any write.
- [`audit-prompts`](commands/audit-prompts/) — Use when auditing session logs for prompts the user always answers the same way, or making the orchestrator ask less: finds options accepted every time, manual approvals, one-word replies and hook denials, delivers an HTML report with the findings and proposed edits. Applies nothing.
- [`backport`](commands/backport/) — Use when the base branch must be merged back into the integration branch — runs the use-case-backport workflow.
- [`create-tracker-issue`](commands/create-tracker-issue/) — Use when authoring a tracker issue in two parts (engineer view, then agent context); tracker, key and language come from the parent issue or the repo's vocabulary, with the tracker's tools reached through the `tracker` dependency.
- [`create-web-page`](commands/create-web-page/) — Use when building a new landing, marketing, pricing, docs, blog or portfolio page from a brief, including one with immersive scroll. Not for changing a page that exists, app screens or decks.
- [`curate-wiki`](commands/curate-wiki/) — Use when asked to curate or refresh a repo's LLM wiki from its raw sources. Runs the use-case-curate-wiki workflow.
- [`extract-components`](commands/extract-components/) — Use when extracting reusable components or ui-designer tokens from an app codebase, consolidating duplicated UI, or setting up or restructuring a component library or ui-designer system (tokens, variants, a11y, Storybook, packaging, adoption).
- [`find-enforcement-opportunities`](commands/find-enforcement-opportunities/) — Use when looking for skill rules that a Grit lint rule or a post-edit hook could enforce, measuring existing hits and proposing the cheapest enforcement; report only, writes nothing.
- [`hotfix`](commands/hotfix/) — Use when a fix must reach production without waiting for the next integration-to-base promotion — runs the use-case-hotfix workflow.
- [`init-design`](commands/init-design/) — Use when initializing or updating a project's DESIGN.md visual identity layer - tokens and rules extracted from real code and assets. Not for designing or reviewing a page or deck, or inventing a brand.
- [`init-product`](commands/init-product/) — Use when initializing or updating a project's PRODUCT.md context layer - audience and jobs, surfaces and modes, proof ledger, constraints, anti-goals, success signals. Runs the use-case-init-product workflow.
- [`plan`](commands/plan/) — Use when a request needs a plan before implementation: one-line, 5-bullet or spec-first plan by task size, with go-ahead at medium and large.
- [`plan-my-cycle`](commands/plan-my-cycle/) — Use when running the `cycle-planning` skill by command (plan the current cycle, page in the user's language). Alias for that skill. See the skill for full rules, steps and output.
- [`promote`](commands/promote/) — Use when opening or updating a promotion draft PR between long-lived branches — runs the use-case-promote workflow.
- [`refresh-web-page`](commands/refresh-web-page/) — Use when refreshing or redesigning an existing public web page or site - landing, marketing, pricing, docs, blog, portfolio. Not for a new page, app screens, or the leobo96 personal site, which has its own refresh rules.
- [`retarget-branch`](commands/retarget-branch/) — Use when a PR is CONFLICTING and must be rebased, or when a feature branch and its PR must move to another base — runs the use-case-retarget-branch workflow.
- [`ship`](commands/ship/) — Use when asked to ship or merge and clean up a PR — runs the use-case-ship workflow.
- [`triage-dependabot`](commands/triage-dependabot/) — Use when asked to triage open Dependabot PRs, giving one verdict per PR. Runs the use-case-triage-dependabot workflow.
- [`triage-inbox`](commands/triage-inbox/) — Use when asked to triage CI, error monitoring, support inbox and Linear inbox together. Opens tracker umbrella issue with 3-line TL;DR plus one table per inbox, root-causes every item, specs rest as related issues, then stops. Never implements.
- [`triage-pr-comments`](commands/triage-pr-comments/) — Use when asked to triage the comments on your own PRs and tracker issues. Runs the use-case-triage-pr-comments workflow.
- [`triage-sentry-nonprod`](commands/triage-sentry-nonprod/) — Use when listing and triaging unresolved NON-PROD error-monitoring issues. Runs the use-case-triage-sentry-nonprod workflow.
- [`triage-sentry-prod`](commands/triage-sentry-prod/) — Use when triaging unresolved PROD error-monitoring issues. Runs the use-case-triage-sentry-prod workflow.
- [`whats-next`](commands/whats-next/) — Use when asked what is next, where things stand, or for a progress bar ("pb"), reporting open PRs, runs, worktrees and open items and ranking at most five next actions, or printing a 20-cell progress bar with percent and one next action. Report-only.
