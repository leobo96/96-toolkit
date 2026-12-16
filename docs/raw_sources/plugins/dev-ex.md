# dev-ex (0.7.0)

DevEx skill packet: codebase health (monorepo, declutter), enforcement discovery, add-skills-to-organization, command-to-skill-alias. (Library — no agent.)

Source: `./plugins/dev-ex`

## Skills (8)

- [`analytics-tracking-audit`](skills/analytics-tracking-audit/) — Use when auditing, planning or implementing product-analytics tracking for a feature, or when asked whether a flow's tracking works, scores or reconciles. Three modes (plan, implement, audit) with a scorecard; needs the repo's `Analytics` key.
- [`command-to-skill-alias`](skills/command-to-skill-alias/) — Use when converting a user-invoked command into a skill with an alias command.
- [`cut-text`](skills/cut-text/) — Use when text must get shorter without losing a fact - a skill, agent prompt, CLAUDE.md block, README, doc or bloated reply that is too long, or a length check rejected it.
- [`domain-dev-ex-add-skills-to-organization`](skills/domain-dev-ex-add-skills-to-organization/) — Use when new knowledge enters the organization — placing skills in their owning plugin and agents, folding a rule corpus into references, extracting from an external package, or adding one rule bullet to a skill (including PR review comments into rules).
- [`domain-dev-ex-declutter-cleanup`](skills/domain-dev-ex-declutter-cleanup/) — Use when auditing repo-plus-setup hygiene — scouts find, the developer picks, edits land in small verified batches, everything outward goes through a draft PR.
- [`domain-dev-ex-find-enforcement-opportunities`](skills/domain-dev-ex-find-enforcement-opportunities/) — Use when looking for skill rules that a Grit lint rule or a post-edit hook could enforce, measuring existing hits and proposing the cheapest enforcement; report only, writes nothing.
- [`domain-dev-ex-session-prompt-audit`](skills/domain-dev-ex-session-prompt-audit/) — Use when auditing session logs for prompts the user always answers the same way, or making the orchestrator ask less: finds options accepted every time, manual approvals, one-word replies and hook denials, proposes silent defaults and applies the approved ones.
- [`monorepo-health-check`](skills/monorepo-health-check/) — Use when auditing monorepo health — typechecking, dependency resolution, lockfile conflicts, workspace exports, Biome/Grit plugin cost.
