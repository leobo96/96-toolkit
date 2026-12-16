# leo-domain-platform

## leo-domain-platform

# leo-domain-platform (0.1.0)

Platform and release skills catalogue: SST stage ops, ship PRs, promotion PRs, git flow, back-port, hotfix, retarget branch.

Source: `./plugins/leo-domain-platform`

## Skills (7)

- [`leo-git-flow-release`](skills/leo-git-flow-release/) — Use when committing, branching, rebasing, force-pushing, opening or merging a PR, working with git worktrees, or running destructive git commands (promotion, back-port and CI triage have their own skills).
- [`leo-merge-gate`](skills/leo-merge-gate/) — Use when a PR is about to be merged or landed and a verdict is needed first. Decides per PR whether to auto-merge, ask a human to review or stop, with the reason and the person to ask. Report-only until the verdict is AUTO-MERGE.
- [`leo-persisted-schema-migration`](skills/leo-persisted-schema-migration/) — Use when changing a persisted row's stored shape or renaming persisted keys the web reads, or deciding whether two PRs ship separately (backfills, projections, schema). Deploy-safe multi-PR migration; needs `Release branch`, `Data store`, `Identity stores`.
- [`leo-pr-hygiene-gate`](skills/leo-pr-hygiene-gate/) — Use when running the pre-PR hygiene gate before opening or updating a PR, or linting a PR body (number or file path) - typecheck, lint and dead-code commands, git state, a reviewer pass and PR body checks; report only, fixes nothing.
- [`leo-preflight-checks`](skills/leo-preflight-checks/) — Use when starting or shipping a ticket, opening a branch for a tracker issue, or before a hotfix, checking overlapping work on the base branch, stale local base, active cloud account, branch and worktree ownership and issue status. Report-only.
- [`leo-satellite-app-linking`](skills/leo-satellite-app-linking/) — Use when creating a new web app that the main app sends users to (internal tool, admin or companion app), including how each stage (prod, staging, dev) gets its own address, env, sign-in redirect, backend origin and hand-off link.
- [`leo-sst-stage-ops`](skills/leo-sst-stage-ops/) — Use when a change removes a CloudFormation export (two-wave plan), when an error-monitoring issue is a missing or unbound secret, or when fully wiping a personal or throwaway SST stage to zero resources. SST and CDK repos; wipe is irreversible.


---

## Plugin: `leo-domain-platform`

**7 skill(s):**

- [`leo-git-flow-release`](skills/leo-git-flow-release.md)
- [`leo-merge-gate`](skills/leo-merge-gate.md)
- [`leo-persisted-schema-migration`](skills/leo-persisted-schema-migration.md)
- [`leo-pr-hygiene-gate`](skills/leo-pr-hygiene-gate.md)
- [`leo-preflight-checks`](skills/leo-preflight-checks.md)
- [`leo-satellite-app-linking`](skills/leo-satellite-app-linking.md)
- [`leo-sst-stage-ops`](skills/leo-sst-stage-ops.md)
