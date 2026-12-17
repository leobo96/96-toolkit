# admin (0.7.0)

Admin skills for the plugin owner: user-invoked commands (add rule, add skills, tracker issues, wiki, init, session helpers) and the owner's personal working preferences.

Source: `./plugins/admin`

## Skills (2)

- [`curate-wiki`](skills/curate-wiki/) — Use when asked to curate or refresh a repo's LLM wiki from its raw sources.
- [`preferences`](skills/preferences/) — Use when about to ask the user for a confirmation, approval, decision or next step, when ending a reply, or when choosing how much to check in before acting. Holds the plugin owner's personal working preferences; they apply only where this plugin is installed.

## Commands (12)

- [`add-rule`](commands/add-rule/) — Use when adding one rule bullet to a skill, or turning PR review comments into rules — alias for the add-one-rule mode of the `domain-dev-ex-add-skills-to-organization` skill; see that skill for full rules, steps and output.
- [`add-skills-to-organization`](commands/add-skills-to-organization/) — Use when new knowledge enters the organization — placing skills in their owning plugin and agents, folding a rule corpus, or extracting from an external package — alias for the `domain-dev-ex-add-skills-to-organization` skill; see that skill for full rules, steps and output.
- [`auq`](commands/auq/) — Use when the agent must put a pending decision or next step to the user instead of prose — alias for the `auq` skill; see that skill for full rules, steps and output.
- [`create-tracker-issue`](commands/create-tracker-issue/) — Use when authoring a tracker issue in two parts (engineer view, then agent context) — the `create-tracker-issue` skill in `product-research`; see that skill for full rules, steps and output.
- [`curate-wiki`](commands/curate-wiki/) — Use when asked to curate or refresh a repo's LLM wiki from its raw sources — alias for the `curate-wiki` skill; see that skill for full rules, steps and output.
- [`extract-components`](commands/extract-components/) — Use when extracting reusable components or ui-designer tokens from an app codebase — alias for the `product-eng-extract-components` skill; see that skill for full rules, steps and output.
- [`find-enforcement-opportunities`](commands/find-enforcement-opportunities/) — Use when looking for skill rules that a Grit lint rule or a post-edit hook could enforce — alias for the `domain-dev-ex-find-enforcement-opportunities` skill; see that skill for full rules, steps and output.
- [`init-product`](commands/init-product/) — Use when initializing or updating a project's PRODUCT.md context layer — the `init-product-context` skill in `product-research`; see that skill for full rules, steps and output.
- [`main`](commands/main/) — Use when starting or resuming the main body of work in a session — alias for the `main` skill; see that skill for full rules, steps and output.
- [`plan-my-cycle`](commands/plan-my-cycle/) — Use when running the `use-case-plan-my-cycle` skill by command (plan the current cycle, page in the user's language). Alias for that skill. See the skill for full rules, steps and output.
- [`session-prompt-audit`](commands/session-prompt-audit/) — Use when auditing session prompts — alias for the `domain-dev-ex-session-prompt-audit` skill; see that skill for full rules, steps and output.
- [`whats-next`](commands/whats-next/) — Use when asked what is next, where things stand, or for a progress bar ("pb") — alias for the `whats-next` skill; see that skill for full rules, steps and output.
