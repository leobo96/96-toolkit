# session

## session

# session (1.0.0)

Session habits for working with the person: ask-user decisions, the main working loop, what is next, the progress bar, agent conduct rules and the owner's personal preferences. Includes the auq, main and whats-next commands.

Source: `./plugins/session`

## Skills (6)

- [`agent-behavior-rules`](skills/agent-behavior-rules.md) — Use when a request is ambiguous or large, when answering or reviewing in chat, spawning subagents, before a costly operation, for anything scheduled, headless or cloud-run, or when weighing adding a skill, rule or always-loaded instruction.
- [`auq`](skills/auq.md) — Use when the agent must put a pending decision or next step to the user through the AskUserQuestion tool instead of prose, so the person decides before any write.
- [`main`](skills/main.md) — Use when starting or resuming the main body of work in a session — confirm the base branch and the current main task, then name the single next action on it. Report-only.
- [`preferences`](skills/preferences.md) — Use when about to ask the user for a confirmation, approval, decision or next step, when ending a reply, or when choosing how much to check in before acting. Holds the plugin owner's personal working preferences; they apply only where this plugin is installed.
- [`progress-bar`](skills/progress-bar.md) — Use when asked for a progress bar or "pb": prints a 20-cell bar with percent, the step list and one next action for where the current work stands. Report-only.
- [`whats-next`](skills/whats-next.md) — Use when asked what is next, where things stand, or for a progress bar ("pb"), reporting open PRs, runs, worktrees and open items and ranking at most five next actions, or printing a 20-cell progress bar with percent and one next action. Report-only.

## Commands (3)

- [`auq`](../../../plugins/session/commands/auq/) — Use when the agent must put a pending decision or next step to the user instead of prose — alias for the `auq` skill; see that skill for full rules, steps and output.
- [`main`](../../../plugins/session/commands/main/) — Use when starting or resuming the main body of work in a session — alias for the `main` skill; see that skill for full rules, steps and output.
- [`whats-next`](../../../plugins/session/commands/whats-next/) — Use when asked what is next, where things stand, or for a progress bar ("pb") — alias for the `whats-next` skill; see that skill for full rules, steps and output.


---

## Plugin: `session`

**6 skill(s):**

- [`agent-behavior-rules`](skills/agent-behavior-rules.md)
- [`auq`](skills/auq.md)
- [`main`](skills/main.md)
- [`preferences`](skills/preferences.md)
- [`progress-bar`](skills/progress-bar.md)
- [`whats-next`](skills/whats-next.md)
