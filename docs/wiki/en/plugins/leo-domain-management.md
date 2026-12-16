# leo-domain-management

## leo-domain-management

# leo-domain-management (0.1.0)

Management skills: issue assignment, role impersonation, routing, agent behavior rules.

Source: `./plugins/leo-domain-management`

## Skills (5)

- [`leo-agent-behavior-rules`](skills/leo-agent-behavior-rules/) — Use when a request is ambiguous or large, when answering or reviewing in chat, spawning subagents, before a costly operation, for anything scheduled, headless or cloud-run, or when weighing adding a skill, rule or always-loaded instruction.
- [`leo-assign-issue`](skills/leo-assign-issue/) — Use when a set of issues or use-cases is owned by leo-manager-entry: size each one, decide which role one layer below is responsible, load that role's lane before it acts, and verify each task is completed before reporting.
- [`leo-composition-root`](skills/leo-composition-root/) — Use when you meet "the `<alias>` dependency" in any leo plugin and need the module and skill or agent it stands for, what to do when it is not installed, or when adding a dependency; also to see how the modules compose.
- [`leo-impersonate-role`](skills/leo-impersonate-role/) — Use when a lead must carry a role's work, when choosing between impersonating a role and spawning it as a subagent, or when switching roles inside one session.
- [`leo-routing`](skills/leo-routing/) — Use when a lead (the orchestrator) sizes a change (tier S, M, L), plans, routes or briefs the roles below it, runs a tier L plan, proposes an e2e run, waits on CI, or checks git, PR and worktree preconditions; holds the long steps the lead agents cite.


---

## Plugin: `leo-domain-management`

**5 skill(s):**

- [`leo-agent-behavior-rules`](skills/leo-agent-behavior-rules.md)
- [`leo-assign-issue`](skills/leo-assign-issue.md)
- [`leo-composition-root`](skills/leo-composition-root.md)
- [`leo-impersonate-role`](skills/leo-impersonate-role.md)
- [`leo-routing`](skills/leo-routing.md)
