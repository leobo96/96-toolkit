# dev-ex

## dev-ex

# dev-ex (0.7.0)

DevEx skill packet: codebase health (monorepo, declutter), enforcement discovery, add-skills-to-organization, command-to-skill-alias. (Library — no agent.)

Source: `./plugins/dev-ex`

## Skills (10)

- [`analytics-tracking-audit`](skills/analytics-tracking-audit.md) — Use when auditing, planning or implementing product-analytics tracking for a feature, or when asked whether a flow's tracking works, scores or reconciles. Three modes (plan, implement, audit) with a scorecard; needs the repo's `Analytics` key.
- [`command-to-skill-alias`](skills/command-to-skill-alias.md) — Use when converting a user-invoked command into a skill with an alias command.
- [`cut-text`](skills/cut-text.md) — Use when text must get shorter without losing a fact - a skill, agent prompt, CLAUDE.md block, README, doc or bloated reply that is too long, or a length check rejected it.
- [`dev-servers`](skills/dev-servers.md) — Use when starting the dev servers or Storybook for the current worktree, after checking the gitignored env files and any local auth database; Storybook picks a free port and narrows to the changed stories.
- [`add-skills-to-organization`](skills/add-skills-to-organization.md) — Use when new knowledge enters the organization — placing skills in their owning plugin and agents, folding a rule corpus into references, extracting from an external package, or adding one rule bullet to a skill (including PR review comments into rules).
- [`declutter-cleanup`](skills/declutter-cleanup.md) — Use when auditing repo-plus-setup hygiene — scouts find, the developer picks, edits land in small verified batches, everything outward goes through a draft PR.
- [`find-enforcement-opportunities`](skills/find-enforcement-opportunities.md) — Use when looking for skill rules that a Grit lint rule or a post-edit hook could enforce, measuring existing hits and proposing the cheapest enforcement; report only, writes nothing.
- [`session-prompt-audit`](skills/session-prompt-audit.md) — Use when auditing session logs for prompts the user always answers the same way, or making the orchestrator ask less: finds options accepted every time, manual approvals, one-word replies and hook denials, proposes silent defaults and applies the approved ones.
- [`feature-map`](skills/feature-map.md) — Use when starting work in a repo and a feature map exists or is missing, before planning or briefing a change, when a PR adds, moves or removes a mapped path, or when asked to map, re-map or update the codebase map.
- [`monorepo-health-check`](skills/monorepo-health-check.md) — Use when auditing monorepo health — typechecking, dependency resolution, lockfile conflicts, workspace exports, Biome/Grit plugin cost.

## Commands (4)

- [`add-rule`](../../../plugins/dev-ex/commands/add-rule/) — Use when adding one rule bullet to a skill, or turning PR review comments into rules — alias for the add-one-rule mode of the `add-skills-to-organization` skill; see that skill for full rules, steps and output.
- [`add-skills-to-organization`](../../../plugins/dev-ex/commands/add-skills-to-organization/) — Use when new knowledge enters the organization — placing skills in their owning plugin and agents, folding a rule corpus, or extracting from an external package — alias for the `add-skills-to-organization` skill; see that skill for full rules, steps and output.
- [`find-enforcement-opportunities`](../../../plugins/dev-ex/commands/find-enforcement-opportunities/) — Use when looking for skill rules that a Grit lint rule or a post-edit hook could enforce — alias for the `find-enforcement-opportunities` skill; see that skill for full rules, steps and output.
- [`session-prompt-audit`](../../../plugins/dev-ex/commands/session-prompt-audit/) — Use when auditing session prompts — alias for the `session-prompt-audit` skill; see that skill for full rules, steps and output.


---

## Plugin: `dev-ex`

**11 skill(s):**

- [`add-skills-to-organization`](skills/add-skills-to-organization.md)
- [`analytics-tracking-audit`](skills/analytics-tracking-audit.md)
- [`command-to-skill-alias`](skills/command-to-skill-alias.md)
- [`cut-text`](skills/cut-text.md)
- [`declutter-cleanup`](skills/declutter-cleanup.md)
- [`dev-servers`](skills/dev-servers.md)
- [`feature-map`](skills/feature-map.md)
- [`find-enforcement-opportunities`](skills/find-enforcement-opportunities.md)
- [`monorepo-health-check`](skills/monorepo-health-check.md)
- [`resume-e2e-audit`](skills/resume-e2e-audit.md)
- [`session-prompt-audit`](skills/session-prompt-audit.md)
