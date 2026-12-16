# leo-infra-administration

## leo-infra-administration

# leo-infra-administration (0.7.0)

Admin skills for the plugin owner: user-invoked commands (hotfix, ship, promote, backport and more, each with disable-model-invocation: true) and the owner's personal working preferences.

Source: `./plugins/leo-infra-administration`

## Skills (2)

- [`leo-curate-wiki`](skills/leo-curate-wiki/) — Use when asked to curate or refresh a repo's LLM wiki from its raw sources.
- [`leo-preferences`](skills/leo-preferences/) — Use when about to ask the user for a confirmation, approval, decision or next step, when ending a reply, or when choosing how much to check in before acting. Holds the plugin owner's personal working preferences; they apply only where this plugin is installed.

## Commands (22)

- [`add-rule`](commands/add-rule/) — Use when adding one rule bullet to a skill, or turning PR review comments into rules — alias for the add-one-rule mode of the `leo-domain-dev-ex-add-skills-to-organization` skill; see that skill for full rules, steps and output.
- [`add-skills-to-organization`](commands/add-skills-to-organization/) — Use when new knowledge enters the organization — placing skills in their owning plugin and agents, folding a rule corpus, or extracting from an external package — alias for the `leo-domain-dev-ex-add-skills-to-organization` skill; see that skill for full rules, steps and output.
- [`auq`](commands/auq/) — Use when the agent must put a pending decision or next step to the user instead of prose — alias for the `leo-auq` skill; see that skill for full rules, steps and output.
- [`backport`](commands/backport/) — Use when the base branch must be merged back into the integration branch — alias for the `leo-backport` skill; see that skill for full rules, steps and output.
- [`create-tracker-issue`](commands/create-tracker-issue/) — Use when authoring a tracker issue in two parts (engineer view, then agent context) — the `leo-create-tracker-issue` skill in `leo-domain-product-research`; see that skill for full rules, steps and output.
- [`curate-wiki`](commands/curate-wiki/) — Use when asked to curate or refresh a repo's LLM wiki from its raw sources — alias for the `leo-curate-wiki` skill; see that skill for full rules, steps and output.
- [`extract-components`](commands/extract-components/) — Use when extracting reusable components or leo-ui-designer tokens from an app codebase — alias for the `leo-product-eng-extract-components` skill; see that skill for full rules, steps and output.
- [`find-enforcement-opportunities`](commands/find-enforcement-opportunities/) — Use when looking for skill rules that a Grit lint rule or a post-edit hook could enforce — alias for the `leo-domain-dev-ex-find-enforcement-opportunities` skill; see that skill for full rules, steps and output.
- [`hotfix`](commands/hotfix/) — Use when a fix must reach production without waiting for the next integration-to-base promotion — alias for the `leo-hotfix` skill; see that skill for full rules, steps and output.
- [`init-product`](commands/init-product/) — Use when initializing or updating a project's PRODUCT.md context layer — the `leo-init-product-context` skill in `leo-domain-product-research`; see that skill for full rules, steps and output.
- [`main`](commands/main/) — Use when starting or resuming the main body of work in a session — alias for the `leo-main` skill; see that skill for full rules, steps and output.
- [`plan-my-cycle`](commands/plan-my-cycle/) — Use when running the `leo-use-case-plan-my-cycle` skill by command (plan the current cycle, page in the user's language). Alias for that skill. See the skill for full rules, steps and output.
- [`promote`](commands/promote/) — Use when opening or updating a promotion draft PR between long-lived branches — alias for the `leo-promote` skill; see that skill for full rules, steps and output.
- [`retarget-branch`](commands/retarget-branch/) — Use when a PR is CONFLICTING and must be rebased, or when a feature branch and its PR must move to another base — alias for the `leo-retarget-branch` skill; see that skill for full rules, steps and output.
- [`session-prompt-audit`](commands/session-prompt-audit/) — Use when auditing session prompts — alias for the `leo-domain-dev-ex-session-prompt-audit` skill; see that skill for full rules, steps and output.
- [`ship`](commands/ship/) — Use when asked to ship or merge and clean up a PR — alias for the `leo-ship` skill; see that skill for full rules, steps and output.
- [`triage-dependabot`](commands/triage-dependabot/) — Use when asked to triage open Dependabot PRs, giving one verdict per PR — alias for the `leo-use-case-triage-dependabot` skill; see that skill for full rules, steps and output.
- [`triage-inbox`](commands/triage-inbox/) — Use when running the `leo-use-case-triage-inbox` skill by command. Alias for that skill — see it for full rules, steps and output.
- [`triage-pr-comments`](commands/triage-pr-comments/) — Use when running the `leo-use-case-triage-pr-comments` skill by command. Alias for that skill — see it for full rules, steps and output.
- [`triage-sentry-nonprod`](commands/triage-sentry-nonprod/) — Use when listing and triaging unresolved NON-PROD error-monitoring issues. Alias for the `leo-use-case-nonprod-error-triage` skill — see that skill for full rules, steps and output.
- [`triage-sentry-prod`](commands/triage-sentry-prod/) — Use when triaging unresolved PROD error-monitoring issues. Alias for the `leo-use-case-prod-error-triage` skill — see that skill for full rules, steps and output.
- [`whats-next`](commands/whats-next/) — Use when asked what is next, where things stand, or for a progress bar ("pb") — alias for the `leo-whats-next` skill; see that skill for full rules, steps and output.


---

## Plugin: `leo-infra-administration`

**2 skill(s):**

- [`leo-curate-wiki`](skills/leo-curate-wiki.md)
- [`leo-preferences`](skills/leo-preferences.md)
