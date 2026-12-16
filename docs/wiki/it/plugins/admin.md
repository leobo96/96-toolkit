# admin

## admin

# admin (0.7.0)

Admin skills for the plugin owner: user-invoked commands (hotfix, ship, promote, backport and more, each with disable-model-invocation: true) and the owner's personal working preferences.

Source: `./plugins/admin`

## Skills (2)

- [`curate-wiki`](skills/curate-wiki.md) — Use when asked to curate or refresh a repo's LLM wiki from its raw sources.
- [`preferences`](skills/preferences.md) — Use when about to ask the user for a confirmation, approval, decision or next step, when ending a reply, or when choosing how much to check in before acting. Holds the plugin owner's personal working preferences; they apply only where this plugin is installed.

## Commands (22)

- [`add-rule`](../../../plugins/admin/commands/add-rule/) — Use when adding one rule bullet to a skill, or turning PR review comments into rules — alias for the add-one-rule mode of the `domain-dev-ex-add-skills-to-organization` skill; see that skill for full rules, steps and output.
- [`add-skills-to-organization`](../../../plugins/admin/commands/add-skills-to-organization/) — Use when new knowledge enters the organization — placing skills in their owning plugin and agents, folding a rule corpus, or extracting from an external package — alias for the `domain-dev-ex-add-skills-to-organization` skill; see that skill for full rules, steps and output.
- [`auq`](../../../plugins/admin/commands/auq/) — Use when the agent must put a pending decision or next step to the user instead of prose — alias for the `auq` skill; see that skill for full rules, steps and output.
- [`backport`](../../../plugins/admin/commands/backport/) — Use when the base branch must be merged back into the integration branch — alias for the `backport` skill; see that skill for full rules, steps and output.
- [`create-tracker-issue`](../../../plugins/admin/commands/create-tracker-issue/) — Use when authoring a tracker issue in two parts (engineer view, then agent context) — the `create-tracker-issue` skill in `product-research`; see that skill for full rules, steps and output.
- [`curate-wiki`](../../../plugins/admin/commands/curate-wiki/) — Use when asked to curate or refresh a repo's LLM wiki from its raw sources — alias for the `curate-wiki` skill; see that skill for full rules, steps and output.
- [`extract-components`](../../../plugins/admin/commands/extract-components/) — Use when extracting reusable components or ui-designer tokens from an app codebase — alias for the `product-eng-extract-components` skill; see that skill for full rules, steps and output.
- [`find-enforcement-opportunities`](../../../plugins/admin/commands/find-enforcement-opportunities/) — Use when looking for skill rules that a Grit lint rule or a post-edit hook could enforce — alias for the `domain-dev-ex-find-enforcement-opportunities` skill; see that skill for full rules, steps and output.
- [`hotfix`](../../../plugins/admin/commands/hotfix/) — Use when a fix must reach production without waiting for the next integration-to-base promotion — alias for the `hotfix` skill; see that skill for full rules, steps and output.
- [`init-product`](../../../plugins/admin/commands/init-product/) — Use when initializing or updating a project's PRODUCT.md context layer — the `init-product-context` skill in `product-research`; see that skill for full rules, steps and output.
- [`main`](../../../plugins/admin/commands/main/) — Use when starting or resuming the main body of work in a session — alias for the `main` skill; see that skill for full rules, steps and output.
- [`plan-my-cycle`](../../../plugins/admin/commands/plan-my-cycle/) — Use when running the `use-case-plan-my-cycle` skill by command (plan the current cycle, page in the user's language). Alias for that skill. See the skill for full rules, steps and output.
- [`promote`](../../../plugins/admin/commands/promote/) — Use when opening or updating a promotion draft PR between long-lived branches — alias for the `promote` skill; see that skill for full rules, steps and output.
- [`retarget-branch`](../../../plugins/admin/commands/retarget-branch/) — Use when a PR is CONFLICTING and must be rebased, or when a feature branch and its PR must move to another base — alias for the `retarget-branch` skill; see that skill for full rules, steps and output.
- [`session-prompt-audit`](../../../plugins/admin/commands/session-prompt-audit/) — Use when auditing session prompts — alias for the `domain-dev-ex-session-prompt-audit` skill; see that skill for full rules, steps and output.
- [`ship`](../../../plugins/admin/commands/ship/) — Use when asked to ship or merge and clean up a PR — alias for the `ship` skill; see that skill for full rules, steps and output.
- [`triage-dependabot`](../../../plugins/admin/commands/triage-dependabot/) — Use when asked to triage open Dependabot PRs, giving one verdict per PR — alias for the `use-case-triage-dependabot` skill; see that skill for full rules, steps and output.
- [`triage-inbox`](../../../plugins/admin/commands/triage-inbox/) — Use when running the `use-case-triage-inbox` skill by command. Alias for that skill — see it for full rules, steps and output.
- [`triage-pr-comments`](../../../plugins/admin/commands/triage-pr-comments/) — Use when running the `use-case-triage-pr-comments` skill by command. Alias for that skill — see it for full rules, steps and output.
- [`triage-sentry-nonprod`](../../../plugins/admin/commands/triage-sentry-nonprod/) — Use when listing and triaging unresolved NON-PROD error-monitoring issues. Alias for the `use-case-nonprod-error-triage` skill — see that skill for full rules, steps and output.
- [`triage-sentry-prod`](../../../plugins/admin/commands/triage-sentry-prod/) — Use when triaging unresolved PROD error-monitoring issues. Alias for the `use-case-prod-error-triage` skill — see that skill for full rules, steps and output.
- [`whats-next`](../../../plugins/admin/commands/whats-next/) — Use when asked what is next, where things stand, or for a progress bar ("pb") — alias for the `whats-next` skill; see that skill for full rules, steps and output.


---

## Plugin: `admin`

**2 skill(s):**

- [`curate-wiki`](skills/curate-wiki.md)
- [`preferences`](skills/preferences.md)
