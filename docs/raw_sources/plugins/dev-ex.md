# dev-ex (0.7.0)

DevEx skill packet: codebase health (monorepo, declutter), enforcement discovery, skills-organization-adding, command-skill-aliasing. (Library — no agent.)

Source: `./plugins/dev-ex`

## Skills (10)

- [`analytics-tracking-auditing`](skills/analytics-tracking-auditing/) — Use when auditing, planning or implementing product-analytics tracking for a feature, or when asked whether a flow's tracking works, scores or reconciles. Three modes (plan, implement, audit) with a scorecard; needs the repo's `Analytics` key.
- [`command-skill-aliasing`](skills/command-skill-aliasing/) — Use when converting a user-invoked command into a skill with an alias command.
- [`text-cutting`](skills/text-cutting/) — Use when text must get shorter without losing a fact - a skill, agent prompt, CLAUDE.md block, README, doc or bloated reply that is too long, or a length check rejected it.
- [`dev-servers`](skills/dev-servers/) — Use when starting the dev servers or Storybook for the current worktree, after checking the gitignored env files and any local auth database; Storybook picks a free port and narrows to the changed stories.
- [`skills-organization-adding`](skills/skills-organization-adding/) — Use when new knowledge enters the organization — placing skills in their owning plugin and agents, folding a rule corpus into references, extracting from an external package, or adding one rule bullet to a skill (including PR review comments into rules).
- [`declutter-cleanup`](skills/declutter-cleanup/) — Use when auditing repo-plus-setup hygiene — scouts find, the developer picks, edits land in small verified batches, everything outward goes through a draft PR.
- [`enforcement-opportunities-finding`](skills/enforcement-opportunities-finding/) — Use when looking for skill rules that a Grit lint rule or a post-edit hook could enforce, measuring existing hits and proposing the cheapest enforcement; report only, writes nothing.
- [`prompt-auditing`](skills/prompt-auditing/) — Use when auditing session logs for prompts the user always answers the same way, or making the orchestrator ask less: finds options accepted every time, manual approvals, one-word replies and hook denials, proposes silent defaults and applies the approved ones.
- [`feature-map`](skills/feature-map/) — Use when starting work in a repo and a feature map exists or is missing, before planning or briefing a change, when a PR adds, moves or removes a mapped path, or when asked to map, re-map or update the codebase map.
- [`monorepo-health-check`](skills/monorepo-health-check/) — Use when auditing monorepo health — typechecking, dependency resolution, lockfile conflicts, workspace exports, Biome/Grit plugin cost.

## Commands (4)

- [`add-rule`](commands/add-rule/) — Use when adding one rule bullet to a skill, or turning PR review comments into rules — alias for the add-one-rule mode of the `skills-organization-adding` skill; see that skill for full rules, steps and output.
- [`skills-organization-adding`](commands/skills-organization-adding/) — Use when new knowledge enters the organization — placing skills in their owning plugin and agents, folding a rule corpus, or extracting from an external package — alias for the `skills-organization-adding` skill; see that skill for full rules, steps and output.
- [`enforcement-opportunities-finding`](commands/enforcement-opportunities-finding/) — Use when looking for skill rules that a Grit lint rule or a post-edit hook could enforce — alias for the `enforcement-opportunities-finding` skill; see that skill for full rules, steps and output.
- [`prompt-auditing`](commands/prompt-auditing/) — Use when auditing session prompts — alias for the `prompt-auditing` skill; see that skill for full rules, steps and output.
