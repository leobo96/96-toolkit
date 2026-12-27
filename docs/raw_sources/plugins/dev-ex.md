# dev-ex (0.7.0)

DevEx skill packet: codebase health (monorepo, declutter), enforcement discovery, skills-organization-adding, command-skill-aliasing. (Library — no agent.)

Source: `./plugins/dev-ex`

## Skills (17)

- [`analytics-tracking-auditing`](skills/analytics-tracking-auditing/) — Use when auditing, planning or implementing product-analytics tracking for a feature, or when asked whether a flow's tracking works, scores or reconciles. Three modes (plan, implement, audit) with a scorecard; needs the repo's `Analytics` key.
- [`command-skill-aliasing`](skills/command-skill-aliasing/) — Use when converting a user-invoked command into a skill with an alias command.
- [`dev-server-starting`](skills/dev-server-starting/) — Use when starting dev servers or Storybook for a worktree: env files, preflight checks, ports and readiness.
- [`enforcement-opportunities-finding`](skills/enforcement-opportunities-finding/) — Use when looking for skill rules that a Grit lint rule or a post-edit hook could enforce, measuring existing hits and proposing the cheapest enforcement; report only, writes nothing.
- [`exercise-scaffolding`](skills/exercise-scaffolding/) — Use when creating or moving exercise directories with sections, problems, solutions and explainers that must pass linting.
- [`feature-mapping`](skills/feature-mapping/) — Use when reading, building or updating the map from user-facing features to routes, modules, data, events, specs and owners.
- [`git-worktrees-using`](skills/git-worktrees-using/) — Use when starting feature work that needs isolation from current workspace or before executing implementation plans - ensures an isolated workspace exists via native tools or git worktree fallback
- [`monorepo-health-checking`](skills/monorepo-health-checking/) — Use when auditing monorepo health: typechecking, dependency resolution, lockfile conflicts, workspace exports and plugin cost.
- [`prompt-auditing`](skills/prompt-auditing/) — Use when auditing session logs for prompts the user always answers the same way, or making the orchestrator ask less: finds options accepted every time, manual approvals, one-word replies and hook denials, delivers an HTML report with the findings and proposed edits. Applies nothing.
- [`questionnaire-sending`](skills/questionnaire-sending/) — Use when turning a decision you can't fully answer into a questionnaire for someone else to fill in.
- [`repo-decluttering`](skills/repo-decluttering/) — Use when judging what in a repo and its setup can go: landed branches and worktrees, dead code, stale comments, setup files.
- [`skills-naming-rules`](skills/skills-naming-rules/) — Use when adding, renaming, splitting, merging, moving or deleting a skill or a command, so its type, name, home and checks follow one system.
- [`skills-organization-adding`](skills/skills-organization-adding/) — Use when new knowledge enters the organization — placing skills in their owning plugin and agents, folding a rule corpus into references, extracting from an external package, or adding one rule bullet to a skill (including PR review comments into rules).
- [`skills-writing`](skills/skills-writing/) — Use when creating new skills, editing existing skills, or verifying skills work before deployment
- [`text-cutting`](skills/text-cutting/) — Use when text must get shorter without losing a fact - a skill, agent prompt, CLAUDE.md block, README, doc or bloated reply that is too long, or a length check rejected it.
- [`verification-before-completing`](skills/verification-before-completing/) — Use when about to claim work is complete, fixed, or passing, before committing or creating PRs — requires running verification commands and confirming output before making any success claims; evidence before assertions always
- [`wizard-script-writing`](skills/wizard-script-writing/) — Use when writing an interactive bash script that walks a human through steps only they can perform, capturing each value.

## Commands (4)

