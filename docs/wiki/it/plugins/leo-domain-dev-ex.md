# leo-domain-dev-ex

## leo-domain-dev-ex

# leo-domain-dev-ex (0.7.0)

DevEx skill packet: codebase health (monorepo, declutter), enforcement discovery, add-skills-to-organization, command-to-skill-alias. (Library — no agent.)

Source: `./plugins/leo-domain-dev-ex`

## Skills (8)

- [`leo-analytics-tracking-audit`](skills/leo-analytics-tracking-audit/) — Use when auditing, planning or implementing product-analytics tracking for a feature, or when asked whether a flow's tracking works, scores or reconciles. Three modes (plan, implement, audit) with a scorecard; needs the repo's `Analytics` key.
- [`leo-command-to-skill-alias`](skills/leo-command-to-skill-alias/) — Use when converting a user-invoked command into a skill with an alias command.
- [`leo-cut-text`](skills/leo-cut-text/) — Use when text must get shorter without losing a fact - a skill, agent prompt, CLAUDE.md block, README, doc or bloated reply that is too long, or a length check rejected it.
- [`leo-domain-dev-ex-add-skills-to-organization`](skills/leo-domain-dev-ex-add-skills-to-organization/) — Use when new knowledge enters the organization — placing skills in their owning plugin and agents, folding a rule corpus into references, extracting from an external package, or adding one rule bullet to a skill (including PR review comments into rules).
- [`leo-domain-dev-ex-declutter-cleanup`](skills/leo-domain-dev-ex-declutter-cleanup/) — Use when auditing repo-plus-setup hygiene — scouts find, the developer picks, edits land in small verified batches, everything outward goes through a draft PR.
- [`leo-domain-dev-ex-find-enforcement-opportunities`](skills/leo-domain-dev-ex-find-enforcement-opportunities/) — Use when looking for skill rules that a Grit lint rule or a post-edit hook could enforce, measuring existing hits and proposing the cheapest enforcement; report only, writes nothing.
- [`leo-domain-dev-ex-session-prompt-audit`](skills/leo-domain-dev-ex-session-prompt-audit/) — Use when auditing session logs for prompts the user always answers the same way, or making the orchestrator ask less: finds options accepted every time, manual approvals, one-word replies and hook denials, proposes silent defaults and applies the approved ones.
- [`leo-monorepo-health-check`](skills/leo-monorepo-health-check/) — Use when auditing monorepo health — typechecking, dependency resolution, lockfile conflicts, workspace exports, Biome/Grit plugin cost.


---

## Plugin: `leo-domain-dev-ex`

**8 skill(s):**

- [`leo-analytics-tracking-audit`](skills/leo-analytics-tracking-audit.md)
- [`leo-command-to-skill-alias`](skills/leo-command-to-skill-alias.md)
- [`leo-cut-text`](skills/leo-cut-text.md)
- [`leo-domain-dev-ex-add-skills-to-organization`](skills/leo-domain-dev-ex-add-skills-to-organization.md)
- [`leo-domain-dev-ex-declutter-cleanup`](skills/leo-domain-dev-ex-declutter-cleanup.md)
- [`leo-domain-dev-ex-find-enforcement-opportunities`](skills/leo-domain-dev-ex-find-enforcement-opportunities.md)
- [`leo-domain-dev-ex-session-prompt-audit`](skills/leo-domain-dev-ex-session-prompt-audit.md)
- [`leo-monorepo-health-check`](skills/leo-monorepo-health-check.md)
