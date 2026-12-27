# session

## session

# session (1.0.0)

Session habits for working with the person: ask-user decisions, the main working loop, the progress bar, agent conduct rules and the owner's personal preferences-reading.

Source: `./plugins/session`

## Skills (4)

- [`agent-behavior-rules`](skills/agent-behavior-rules.md) — Use when a request is ambiguous or large, when answering or reviewing in chat, spawning subagents, before a costly operation, for anything scheduled, headless or cloud-run, or when weighing adding a skill, rule or always-loaded instruction.
- [`preferences-reading`](skills/preferences-reading.md) — Use when about to ask the user for a confirmation, approval, decision or next step, when ending a reply, or when choosing how much to check in before acting. Holds the plugin owner's personal working preferences-reading; they apply only where this plugin is installed.
- [`progress-showing`](skills/progress-showing.md) — Use when asked for a progress bar or \"pb\": prints a 20-cell bar with percent, the step list and one next action for where the current work stands. Report-only.
- [`question-asking`](skills/question-asking.md) — Use when the agent must put a pending decision or next step to the user through the AskUserQuestion tool instead of prose, so the person decides before any write.

## Commands (3)



---

## Plugin: `session`

**4 skill(s):**

- [`agent-behavior-rules`](skills/agent-behavior-rules.md)
- [`preferences-reading`](skills/preferences-reading.md)
- [`progress-showing`](skills/progress-showing.md)
- [`question-asking`](skills/question-asking.md)
