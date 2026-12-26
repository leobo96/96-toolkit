# platform

## platform

# platform (1.0.0)

Platform and release skills: SST stage ops, git flow, merge and PR-hygiene gates, preflight checks, persisted-schema migration and satellite-app linking.

Source: `./plugins/platform`

## Skills (8)

- [`releases-releasing`](skills/releases-releasing.md) — Use when committing, branching, rebasing, force-pushing, opening or merging a PR, working with git worktrees, or running destructive git commands (promotion, back-port and CI triage have their own skills).
- [`merge-gating`](skills/merge-gating.md) — Use when a PR is about to be merged or landed and a verdict is needed first. Decides per PR whether to auto-merge, ask a human to review or stop, with the reason and the person to ask. Report-only until the verdict is AUTO-MERGE.
- [`migration-schema-persisting`](skills/migration-schema-persisting.md) — Use when changing a persisted row's stored shape or renaming persisted keys the web reads, or deciding whether two PRs ship separately (backfills, projections, schema). Deploy-safe multi-PR migration; needs `Release branch`, `Data store`, `Identity stores`.
- [`platform-agent-soul`](skills/platform-agent-soul.md) — Use when releasing to prod — ship, promote, CI/CD, git flow
- [`pr-hygiene-gating`](skills/pr-hygiene-gating.md) — Use when running the pre-PR hygiene gate before opening or updating a PR, or linting a PR body (number or file path) - typecheck, lint and dead-code commands, git state, a reviewer pass and PR body checks; report only, fixes nothing.
- [`use-case-checks-preflight`](skills/use-case-checks-preflight.md) — Use when starting or shipping a ticket, opening a branch for a tracker issue, or before a hotfix, checking overlapping work on the base branch, stale local base, active cloud account, branch and worktree ownership and issue status. Report-only.
- [`satellite-app-linking`](skills/satellite-app-linking.md) — Use when creating a new web app that the main app sends users to (internal tool, admin or companion app), including how each stage (prod, staging, dev) gets its own address, env, sign-in redirect, backend origin and hand-off link.
- [`sst-stage-operating`](skills/sst-stage-operating.md) — Use when a change removes a CloudFormation export (two-wave plan), when an error-monitoring issue is a missing or unbound secret, or when fully wiping a personal or throwaway SST stage to zero resources. SST and CDK repos; wipe is irreversible.

## Agents (1)

- [`platform`](agents/platform.md) — Platform / DevOps agent (release manager). Owns pipeline infrastructure and release tooling: ship PRs, promotion PRs, git flow release, backport, retarget branch, persisted schema migration, SST stage ops. Promotion to prod, shipping PRs and CI/CD infrastructure are devops responsibilities — not individual coder test failures.


---

## Plugin: `platform`

**8 skill(s):**

- [`releases-releasing`](skills/releases-releasing.md)
- [`merge-gating`](skills/merge-gating.md)
- [`migration-schema-persisting`](skills/migration-schema-persisting.md)
- [`platform-agent-soul`](skills/platform-agent-soul.md)
- [`pr-hygiene-gating`](skills/pr-hygiene-gating.md)
- [`use-case-checks-preflight`](skills/use-case-checks-preflight.md)
- [`satellite-app-linking`](skills/satellite-app-linking.md)
- [`sst-stage-operating`](skills/sst-stage-operating.md)
