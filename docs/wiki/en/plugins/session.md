# session

## session

# session (1.0.0)

Session habits for working with the person: ask-user decisions, the main working loop, what is next, the progress bar, agent conduct rules and the owner's personal preferences-reading. Includes the asking-questions, main and next-optimizing commands.

Source: `./plugins/session`

## Skills (6)

- [`agent-behavior-rules`](skills/agent-behavior-rules.md) — Use when a request is ambiguous or large, when answering or reviewing in chat, spawning subagents, before a costly operation, for anything scheduled, headless or cloud-run, or when weighing adding a skill, rule or always-loaded instruction.
- [`asking-questions`](skills/asking-questions.md) — Use when the agent must put a pending decision or next step to the user through the AskUserQuestion tool instead of prose, so the person decides before any write.
- [`main`](skills/main.md) — Use when starting or resuming the main body of work in a session — confirm the base branch and the current main task, then name the single next action on it. Report-only.
- [`preferences-reading`](skills/preferences-reading.md) — Use when about to ask the user for a confirmation, approval, decision or next step, when ending a reply, or when choosing how much to check in before acting. Holds the plugin owner's personal working preferences-reading; they apply only where this plugin is installed.
- [`progress-showing`](skills/progress-showing.md) — Use when asked for a progress bar or "pb": prints a 20-cell bar with percent, the step list and one next action for where the current work stands. Report-only.
- [`next-optimizing`](skills/next-optimizing.md) — Use when asked what is next, where things stand, or for a progress bar ("pb"), reporting open PRs, runs, worktrees and open items and ranking at most five next actions, or printing a 20-cell progress bar with percent and one next action. Report-only.

## Commands (3)

- [`asking-questions`](../../../plugins/session/commands/asking-questions/) — Use when the agent must put a pending decision or next step to the user instead of prose — alias for the `asking-questions` skill; see that skill for full rules, steps and output.
- [`main`](../../../plugins/session/commands/main/) — Use when starting or resuming the main body of work in a session — alias for the `main` skill; see that skill for full rules, steps and output.
- [`next-optimizing`](../../../plugins/session/commands/next-optimizing/) — Use when asked what is next, where things stand, or for a progress bar ("pb") — alias for the `next-optimizing` skill; see that skill for full rules, steps and output.


---

## Plugin: `session`

**6 skill(s):**

- [`agent-behavior-rules`](skills/agent-behavior-rules.md)
- [`asking-questions`](skills/asking-questions.md)
- [`main`](skills/main.md)
- [`preferences-reading`](skills/preferences-reading.md)
- [`progress-showing`](skills/progress-showing.md)
- [`next-optimizing`](skills/next-optimizing.md)
