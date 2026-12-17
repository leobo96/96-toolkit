# triage

## triage

# triage (1.0.0)

Triage slice: the unresolved prod and non-prod error-monitoring issues, Dependabot PRs, PR review comments and the combined inbox, each ending in a verdict or a tracker issue. Includes the user-invoked triage commands.

Source: `./plugins/triage`

## Skills (6)

- [`use-case-nonprod-error-triage`](skills/use-case-nonprod-error-triage.md) — Use when listing and triaging unresolved NON-PROD error-monitoring issues (staging, dev, personal stages), grouped by stage then category, to catch regressions before promotion; report-only. Prod is `use-case-prod-error-triage`.
- [`use-case-prod-error-resolution`](skills/use-case-prod-error-resolution.md) — Use when findings from a prod error triage, audit or review need fixing (one umbrella PR with one sub-PR per fix, planning first and building only after the user says yes) or when error-monitoring issues must be resolved after a fix merged. Investigation is `use-case-prod-error-triage`.
- [`use-case-prod-error-triage`](skills/use-case-prod-error-triage.md) — Use when triaging unresolved PROD error-monitoring issues (ranked by user and revenue impact) and root-causing each one; investigation only, report-only. Fixing and resolving the issues is `use-case-prod-error-resolution`.
- [`use-case-triage-dependabot`](skills/use-case-triage-dependabot.md) — Use when asked to triage open Dependabot PRs, giving one verdict per PR (READY, NEEDS-WORK or BLOCK) from the manifest diff, pin leaks, hazard packages and CI by head SHA. Report-only; needs `Base branch` and `Package manager`.
- [`use-case-triage-inbox`](skills/use-case-triage-inbox.md) — Use when asked to triage CI, error monitoring, support inbox and Linear inbox together. Opens tracker umbrella issue with 3-line TL;DR plus one table per inbox, root-causes every item, specs rest as related issues, then stops. Never implements.
- [`use-case-triage-pr-comments`](skills/use-case-triage-pr-comments.md) — Use when asked to triage the human comments on the user's own PRs (open and merged) and on the linked tracker issues, fix what they raise in one umbrella PR, and reply on the PR and the tracker.

## Commands (5)

- [`triage-dependabot`](../../../plugins/triage/commands/triage-dependabot/) — Use when asked to triage open Dependabot PRs, giving one verdict per PR — alias for the `use-case-triage-dependabot` skill; see that skill for full rules, steps and output.
- [`triage-inbox`](../../../plugins/triage/commands/triage-inbox/) — Use when running the `use-case-triage-inbox` skill by command. Alias for that skill — see it for full rules, steps and output.
- [`triage-pr-comments`](../../../plugins/triage/commands/triage-pr-comments/) — Use when running the `use-case-triage-pr-comments` skill by command. Alias for that skill — see it for full rules, steps and output.
- [`triage-sentry-nonprod`](../../../plugins/triage/commands/triage-sentry-nonprod/) — Use when listing and triaging unresolved NON-PROD error-monitoring issues. Alias for the `use-case-nonprod-error-triage` skill — see that skill for full rules, steps and output.
- [`triage-sentry-prod`](../../../plugins/triage/commands/triage-sentry-prod/) — Use when triaging unresolved PROD error-monitoring issues. Alias for the `use-case-prod-error-triage` skill — see that skill for full rules, steps and output.


---

## Plugin: `triage`

**6 skill(s):**

- [`use-case-nonprod-error-triage`](skills/use-case-nonprod-error-triage.md)
- [`use-case-prod-error-resolution`](skills/use-case-prod-error-resolution.md)
- [`use-case-prod-error-triage`](skills/use-case-prod-error-triage.md)
- [`use-case-triage-dependabot`](skills/use-case-triage-dependabot.md)
- [`use-case-triage-inbox`](skills/use-case-triage-inbox.md)
- [`use-case-triage-pr-comments`](skills/use-case-triage-pr-comments.md)
