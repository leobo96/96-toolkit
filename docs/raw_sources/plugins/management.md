# management (0.1.0)

Management skills: issue assignment, role impersonation, routing, agent behavior rules.

Source: `./plugins/management`

## Skills (12)

- [`agent-behavior-rules`](skills/agent-behavior-rules/) — Use when a request is ambiguous or large, when answering or reviewing in chat, spawning subagents, before a costly operation, for anything scheduled, headless or cloud-run, or when weighing adding a skill, rule or always-loaded instruction.
- [`assign-issue`](skills/assign-issue/) — Use when a set of issues or use-cases is owned by manager-entry: size each one, decide which role one layer below is responsible, load that role's lane before it acts, and verify each task is completed before reporting.
- [`auq`](skills/auq/) — Use when the agent must put a pending decision or next step to the user through the AskUserQuestion tool instead of prose, so the person decides before any write.
- [`composition-root`](skills/composition-root/) — Use when you meet "the `<alias>` dependency" in any 96 Toolkit plugin and need the module and skill or agent it stands for, what to do when it is not installed, or when adding a dependency; also to see how the modules compose.
- [`domain-shared-pb`](skills/domain-shared-pb/) — Use when asked for a progress bar or "pb": prints a 20-cell bar with percent, the step list and one next action for where the current work stands. Report-only.
- [`handoff`](skills/handoff/) — Use when writing a handoff note for a human teammate taking over this work - TL;DR, what is done, risks, open items with owners, how to verify and gotchas, with secrets redacted.
- [`impersonate-role`](skills/impersonate-role/) — Use when a lead must carry a role's work, when choosing between impersonating a role and spawning it as a subagent, or when switching roles inside one session.
- [`main`](skills/main/) — Use when starting or resuming the main body of work in a session — confirm the base branch and the current main task, then name the single next action on it. Report-only.
- [`preferences`](skills/preferences/) — Use when about to ask the user for a confirmation, approval, decision or next step, when ending a reply, or when choosing how much to check in before acting. Holds the plugin owner's personal working preferences; they apply only where this plugin is installed.
- [`routing`](skills/routing/) — Use when a lead (the orchestrator) sizes a change (tier S, M, L), plans, routes or briefs the roles below it, runs a tier L plan, proposes an e2e run, waits on CI, or checks git, PR and worktree preconditions; holds the long steps the lead agents cite.
- [`whats-next`](skills/whats-next/) — Use when asked what is next, where things stand, or for a progress bar ("pb"), reporting open PRs, runs, worktrees and open items and ranking at most five next actions, or printing a 20-cell progress bar with percent and one next action. Report-only.
- [`write-team-messages`](skills/write-team-messages/) — Use when drafting a team-channel message or transactional email copy that introduces a sequence with a colon; writes drafts for user consent before sending.

## Commands (3)

- [`auq`](commands/auq/) — Use when the agent must put a pending decision or next step to the user instead of prose — alias for the `auq` skill; see that skill for full rules, steps and output.
- [`main`](commands/main/) — Use when starting or resuming the main body of work in a session — alias for the `main` skill; see that skill for full rules, steps and output.
- [`whats-next`](commands/whats-next/) — Use when asked what is next, where things stand, or for a progress bar ("pb") — alias for the `whats-next` skill; see that skill for full rules, steps and output.
