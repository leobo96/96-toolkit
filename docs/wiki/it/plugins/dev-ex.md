# dev-ex

## dev-ex

# dev-ex (0.7.0)

DevEx skill packet: codebase health (monorepo, declutter), enforcement discovery, skills-organization-adding, command-skill-aliasing. (Library — no agent.)

Source: `./plugins/dev-ex`

## Skills (17)

- [`analytics-tracking-auditing`](skills/analytics-tracking-auditing.md) — Use when auditing, planning or implementing product-analytics tracking for a feature, or when asked whether a flow's tracking works, scores or reconciles. Three modes (plan, implement, audit) with a scorecard; needs the repo's `Analytics` key.
- [`command-skill-aliasing`](skills/command-skill-aliasing.md) — Use when converting a user-invoked command into a skill with an alias command.
- [`dev-server-starting`](skills/dev-server-starting.md) — Use when starting dev servers or Storybook for a worktree: env files, preflight checks, ports and readiness.
- [`enforcement-opportunities-finding`](skills/enforcement-opportunities-finding.md) — Use when looking for skill rules that a Grit lint rule or a post-edit hook could enforce, measuring existing hits and proposing the cheapest enforcement; report only, writes nothing.
- [`exercise-scaffolding`](skills/exercise-scaffolding.md) — Use when creating or moving exercise directories with sections, problems, solutions and explainers that must pass linting.
- [`feature-mapping`](skills/feature-mapping.md) — Use when reading, building or updating the map from user-facing features to routes, modules, data, events, specs and owners.
- [`git-worktrees-using`](skills/git-worktrees-using.md) — Use when starting feature work that needs isolation from current workspace or before executing implementation plans - ensures an isolated workspace exists via native tools or git worktree fallback
- [`monorepo-health-checking`](skills/monorepo-health-checking.md) — Use when auditing monorepo health: typechecking, dependency resolution, lockfile conflicts, workspace exports and plugin cost.
- [`prompt-auditing`](skills/prompt-auditing.md) — Use when auditing session logs for prompts the user always answers the same way, or making the orchestrator ask less: finds options accepted every time, manual approvals, one-word replies and hook denials, delivers an HTML report with the findings and proposed edits. Applies nothing.
- [`questionnaire-sending`](skills/questionnaire-sending.md) — Use when turning a decision you can't fully answer into a questionnaire for someone else to fill in.
- [`repo-decluttering`](skills/repo-decluttering.md) — Use when judging what in a repo and its setup can go: landed branches and worktrees, dead code, stale comments, setup files.
- [`skills-naming-rules`](skills/skills-naming-rules.md) — Use when adding, renaming, splitting, merging, moving or deleting a skill or a command, so its type, name, home and checks follow one system.
- [`skills-organization-adding`](skills/skills-organization-adding.md) — Use when new knowledge enters the organization — placing skills in their owning plugin and agents, folding a rule corpus into references, extracting from an external package, or adding one rule bullet to a skill (including PR review comments into rules).
- [`skills-writing`](skills/skills-writing.md) — Use when creating new skills, editing existing skills, or verifying skills work before deployment
- [`text-cutting`](skills/text-cutting.md) — Use when text must get shorter without losing a fact - a skill, agent prompt, CLAUDE.md block, README, doc or bloated reply that is too long, or a length check rejected it.
- [`verification-before-completing`](skills/verification-before-completing.md) — Use when about to claim work is complete, fixed, or passing, before committing or creating PRs — requires running verification commands and confirming output before making any success claims; evidence before assertions always
- [`wizard-script-writing`](skills/wizard-script-writing.md) — Use when writing an interactive bash script that walks a human through steps only they can perform, capturing each value.

## Commands (4)



---

## Plugin: `dev-ex`

**17 skill(s):**

- [`analytics-tracking-auditing`](skills/analytics-tracking-auditing.md)
- [`command-skill-aliasing`](skills/command-skill-aliasing.md)
- [`dev-server-starting`](skills/dev-server-starting.md)
- [`enforcement-opportunities-finding`](skills/enforcement-opportunities-finding.md)
- [`exercise-scaffolding`](skills/exercise-scaffolding.md)
- [`feature-mapping`](skills/feature-mapping.md)
- [`git-worktrees-using`](skills/git-worktrees-using.md)
- [`monorepo-health-checking`](skills/monorepo-health-checking.md)
- [`prompt-auditing`](skills/prompt-auditing.md)
- [`questionnaire-sending`](skills/questionnaire-sending.md)
- [`repo-decluttering`](skills/repo-decluttering.md)
- [`skills-naming-rules`](skills/skills-naming-rules.md)
- [`skills-organization-adding`](skills/skills-organization-adding.md)
- [`skills-writing`](skills/skills-writing.md)
- [`text-cutting`](skills/text-cutting.md)
- [`verification-before-completing`](skills/verification-before-completing.md)
- [`wizard-script-writing`](skills/wizard-script-writing.md)
