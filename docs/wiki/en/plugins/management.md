# management

## management

# management (1.0.0)

Orchestration: sizing and routing-doing a request, the composition root (alias table and modules map), issue assignment and role impersonation.

Source: `./plugins/management`

## Skills (5)

- [`issue-assigning`](skills/issue-assigning.md) — Use when a set of issues or use-cases is owned by manager-entry: size each one, decide which role one layer below is responsible, load that role's lane before it acts, and verify each task is completed before reporting.
- [`roots-composing`](skills/roots-composing.md) — Use when you meet "the `<alias>` dependency" in any 96 Toolkit plugin and need the module and skill or agent it stands for, what to do when it is not installed, or when adding a dependency; also to see how the modules compose.
- [`role-impersonating`](skills/role-impersonating.md) — Use when a lead must carry a role's work, when choosing between impersonating a role and spawning it as a subagent, or when switching roles inside one session.
- [`manager-entry-agent-soul`](skills/manager-entry-agent-soul.md) — Use when running the entry shell and tech lead role — sizes and routes the person's request, owns the composition root (alias table, modules map), dispatches to port contracts and use cases, coordinates code review and QA sign-off.
- [`routing-doing`](skills/routing-doing.md) — Use when a lead (the orchestrator) sizes a change (tier S, M, L), plans, routes or briefs the roles below it, runs a tier L plan, proposes an e2e run, waits on CI, or checks git, PR and worktree preconditions; holds the long steps the lead agents cite.

## Agents (1)

- [`manager-entry`](agents/manager-entry.md) — Session entry shell and tech lead: holds the session tools and permissions, sizes and routes the person's request, is the only outside-system caller, and coordinates code review and QA sign-off.


---

## Plugin: `management`

**5 skill(s):**

- [`issue-assigning`](skills/issue-assigning.md)
- [`roots-composing`](skills/roots-composing.md)
- [`role-impersonating`](skills/role-impersonating.md)
- [`manager-entry-agent-soul`](skills/manager-entry-agent-soul.md)
- [`routing-doing`](skills/routing-doing.md)
