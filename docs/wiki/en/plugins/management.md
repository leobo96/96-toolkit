# management

## management

# management (0.1.0)

Management skills: issue assignment, role impersonation, routing, agent behavior rules.

Source: `./plugins/management`

## Skills (5)

- [`agent-behavior-rules`](skills/agent-behavior-rules.md) — Use when a request is ambiguous or large, when answering or reviewing in chat, spawning subagents, before a costly operation, for anything scheduled, headless or cloud-run, or when weighing adding a skill, rule or always-loaded instruction.
- [`assign-issue`](skills/assign-issue.md) — Use when a set of issues or use-cases is owned by manager-entry: size each one, decide which role one layer below is responsible, load that role's lane before it acts, and verify each task is completed before reporting.
- [`composition-root`](skills/composition-root.md) — Use when you meet "the `<alias>` dependency" in any 96 Toolkit plugin and need the module and skill or agent it stands for, what to do when it is not installed, or when adding a dependency; also to see how the modules compose.
- [`impersonate-role`](skills/impersonate-role.md) — Use when a lead must carry a role's work, when choosing between impersonating a role and spawning it as a subagent, or when switching roles inside one session.
- [`routing`](skills/routing.md) — Use when a lead (the orchestrator) sizes a change (tier S, M, L), plans, routes or briefs the roles below it, runs a tier L plan, proposes an e2e run, waits on CI, or checks git, PR and worktree preconditions; holds the long steps the lead agents cite.


---

## Plugin: `management`

**5 skill(s):**

- [`agent-behavior-rules`](skills/agent-behavior-rules.md)
- [`assign-issue`](skills/assign-issue.md)
- [`composition-root`](skills/composition-root.md)
- [`impersonate-role`](skills/impersonate-role.md)
- [`routing`](skills/routing.md)
