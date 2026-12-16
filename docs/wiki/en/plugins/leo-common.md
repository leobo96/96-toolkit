# leo-common

## leo-common

# leo-common (0.11.0)

Shared rules and conventions that apply to every plugin: engineer roles, dev servers, feature map, what's next.

Source: `./plugins/leo-common`

## Skills (10)

- [`leo-auq`](skills/leo-auq/) — Use when the agent must put a pending decision or next step to the user through the AskUserQuestion tool instead of prose, so the person decides before any write.
- [`leo-create-slides-artifact`](skills/leo-create-slides-artifact/) — Use when asked to make a slide deck, presentation or handoff deck as a Claude artifact, or to restyle or extend one, so the design system is resolved before any colour or typeface is chosen.
- [`leo-decision-artifact`](skills/leo-decision-artifact/) — Use when the user's decisions from a triage, audit or plan are collected on an artifact page (a decision sheet with options and notes), when asked to build, update or check one, or when told to "check the decision artifact" before acting.
- [`leo-dev-servers`](skills/leo-dev-servers/) — Use when starting the dev servers or Storybook for the current worktree, after checking the gitignored env files and any local auth database; Storybook picks a free port and narrows to the changed stories.
- [`leo-domain-shared-pb`](skills/leo-domain-shared-pb/) — Use when asked for a progress bar or "pb": prints a 20-cell bar with percent, the step list and one next action for where the current work stands. Report-only.
- [`leo-feature-map`](skills/leo-feature-map/) — Use when starting work in a repo and a feature map exists or is missing, before planning or briefing a change, when a PR adds, moves or removes a mapped path, or when asked to map, re-map or update the codebase map.
- [`leo-handoff`](skills/leo-handoff/) — Use when writing a handoff note for a human teammate taking over this work - TL;DR, what is done, risks, open items with owners, how to verify and gotchas, with secrets redacted.
- [`leo-main`](skills/leo-main/) — Use when starting or resuming the main body of work in a session — confirm the base branch and the current main task, then name the single next action on it. Report-only.
- [`leo-whats-next`](skills/leo-whats-next/) — Use when asked what is next, where things stand, or for a progress bar ("pb"), reporting open PRs, runs, worktrees and open items and ranking at most five next actions, or printing a 20-cell progress bar with percent and one next action. Report-only.
- [`leo-write-team-messages`](skills/leo-write-team-messages/) — Use when drafting a team-channel message or transactional email copy that introduces a sequence with a colon; writes drafts for user consent before sending.


---

## Plugin: `leo-common`

**10 skill(s):**

- [`leo-auq`](skills/leo-auq.md)
- [`leo-create-slides-artifact`](skills/leo-create-slides-artifact.md)
- [`leo-decision-artifact`](skills/leo-decision-artifact.md)
- [`leo-dev-servers`](skills/leo-dev-servers.md)
- [`leo-domain-shared-pb`](skills/leo-domain-shared-pb.md)
- [`leo-feature-map`](skills/leo-feature-map.md)
- [`leo-handoff`](skills/leo-handoff.md)
- [`leo-main`](skills/leo-main.md)
- [`leo-whats-next`](skills/leo-whats-next.md)
- [`leo-write-team-messages`](skills/leo-write-team-messages.md)
