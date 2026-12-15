# Resolve in the error monitor

Run after the umbrella (or a single fix PR) merged into the Base branch. Tool calls: the adapter of the `error-monitor` dependency (load it first); the resolve command takes the numeric issue id, not the short id.

## The convention (the owner's)
- Set **resolved in the next release** for every issue the work tackled, at merge, before the promotion and its deploy. Do not wait for the release deploy.
- Do it **even when the fix is partial or the cause unproven** (a fix covering 3 of 6 names, a log-only change, a guard whose root cause stays open). The next event reopens the issue as a regression: that recurrence is the signal, and an issue left open would hide whether the fix worked.
- Leave open, unresolved, only an issue the work did not touch or one the user decided to keep as a signal with no fix (say it in the report).
- This overrides the "leave open until the promotion deploy is green" default of `leo-agentic-platform-ship` for issues tackled through this skill.

## Steps
1. List the issues the PRs fixed: the PR bodies' `Fixes`/`Refs` lines and the triage findings, one numeric id each.
2. Resolve each in the next release (the adapter's `next-release` mode); never "resolved now" before the deploy is green.
3. Read each back and confirm `resolved`; report issues still firing after the deploy time as such.
4. Put the list in the promotion PR's "To resolve after deploy" section as already set, with the partial ones named, so nobody resolves them again by hand.

## Other changes
Ignore expected noise with the tool's until-escalating mode, never forever; pass a reason; verify a bulk change by re-querying. A changed status is a write: only after the user's go or an explicit request.

## Has the fix shipped?
`references/triage-sentry-prod-execution.md` of `leo-use-case-prod-error-triage` ("Live in prod" check): needed only to say a fix is live, not to resolve in the next release.
