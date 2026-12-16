# common

## common

# common (0.11.0)

Shared rules and conventions that apply to every plugin: engineer roles, dev servers, feature map, what's next.

Source: `./plugins/common`

## Skills (10)

- [`auq`](skills/auq.md) — Use when the agent must put a pending decision or next step to the user through the AskUserQuestion tool instead of prose, so the person decides before any write.
- [`create-slides-artifact`](skills/create-slides-artifact.md) — Use when asked to make a slide deck, presentation or handoff deck as a Claude artifact, or to restyle or extend one, so the design system is resolved before any colour or typeface is chosen.
- [`decision-artifact`](skills/decision-artifact.md) — Use when the user's decisions from a triage, audit or plan are collected on an artifact page (a decision sheet with options and notes), when asked to build, update or check one, or when told to "check the decision artifact" before acting.
- [`dev-servers`](skills/dev-servers.md) — Use when starting the dev servers or Storybook for the current worktree, after checking the gitignored env files and any local auth database; Storybook picks a free port and narrows to the changed stories.
- [`domain-shared-pb`](skills/domain-shared-pb.md) — Use when asked for a progress bar or "pb": prints a 20-cell bar with percent, the step list and one next action for where the current work stands. Report-only.
- [`feature-map`](skills/feature-map.md) — Use when starting work in a repo and a feature map exists or is missing, before planning or briefing a change, when a PR adds, moves or removes a mapped path, or when asked to map, re-map or update the codebase map.
- [`handoff`](skills/handoff.md) — Use when writing a handoff note for a human teammate taking over this work - TL;DR, what is done, risks, open items with owners, how to verify and gotchas, with secrets redacted.
- [`main`](skills/main.md) — Use when starting or resuming the main body of work in a session — confirm the base branch and the current main task, then name the single next action on it. Report-only.
- [`whats-next`](skills/whats-next.md) — Use when asked what is next, where things stand, or for a progress bar ("pb"), reporting open PRs, runs, worktrees and open items and ranking at most five next actions, or printing a 20-cell progress bar with percent and one next action. Report-only.
- [`write-team-messages`](skills/write-team-messages.md) — Use when drafting a team-channel message or transactional email copy that introduces a sequence with a colon; writes drafts for user consent before sending.


---

## Plugin: `common`

**10 skill(s):**

- [`auq`](skills/auq.md)
- [`create-slides-artifact`](skills/create-slides-artifact.md)
- [`decision-artifact`](skills/decision-artifact.md)
- [`dev-servers`](skills/dev-servers.md)
- [`domain-shared-pb`](skills/domain-shared-pb.md)
- [`feature-map`](skills/feature-map.md)
- [`handoff`](skills/handoff.md)
- [`main`](skills/main.md)
- [`whats-next`](skills/whats-next.md)
- [`write-team-messages`](skills/write-team-messages.md)
