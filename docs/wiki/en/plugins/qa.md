# qa

## qa

# qa (1.0.0)

QA skills: independent verification, journey walks, CI failure fixing, bug-fix verification, test architecture and suite audits, e2e scoring, pre-launch sweep and the sign-off gate.

Source: `./plugins/qa`

## Skills (9)

- [`ci-failure-fixing`](skills/ci-failure-fixing.md) — Use when CI is failing on a PR or branch, or when reading the advisory CI results of a pushed commit, diagnosing each failing shard in parallel, fixing only new failures and verifying on CI only. Argument `watch` only watches the running CI.
- [`verification-bug-fixing`](skills/verification-bug-fixing.md) — Use when asked to fix or investigate a bug or failing test, to prove something exists, is still used or is gone (a repo-wide search, logs, data), or before claiming work is done, fixed or passing (typecheck, lint, tests, UI checks).
- [`use-case-e2e-score-to-max`](skills/use-case-e2e-score-to-max.md) — Use when raising a large Playwright e2e corpus to the top score on the five-criteria rubric, or rescoring it and publishing the audit. Covers checking edits before a test run, what worked, and when agents pay off.
- [`journey-walking`](skills/journey-walking.md) — Use when a feature with a purchase, redeem, sign-up, invite or transactional email is planned, finished or about to be promoted; walks every persona from each entry point to its end state on a deployed stage. Report-only.
- [`sweep-pre-launch`](skills/sweep-pre-launch.md) — Use when a web app is about to launch or a release needs a pre-launch sweep across accessibility, performance, mobile, forms, states, motion, theming, content and marketing, fixing what a diff can fix and listing what needs a device or a human.
- [`qa-agent-soul`](skills/qa-agent-soul.md) — Use when verifying before completion — QA sign-off, test audits, journey walks, pre-launch sweeps, CI fixes
- [`sign-off-giving`](skills/sign-off-giving.md) — Use when asked to sign off a PR before shipping to prod — independent QA verification that the change is tested, verified, and safe to release. Blocks ship until QA signs off.
- [`test-architecture-rules`](skills/test-architecture-rules.md) — Use when writing, reviewing or restructuring tests - vitest, Playwright UI/e2e specs, spies and mocks, choosing the test layer, or converting a file from interaction assertions (toHaveBeenCalledWith) to result assertions. Result-over-interaction and layer rules.
- [`test-suite-auditing`](skills/test-suite-auditing.md) — Use when auditing or speeding up a test suite (strategy, CI speed, flaky tests, import-time slowness, scoring a large UI/e2e corpus), or when CI shows red UI/e2e specs after merges and the specs a merged change may have broken must be found.

## Agents (1)

- [`qa`](agents/qa.md) — QA agent: independent verification before completion, test architecture and audits, journey walks, pre-launch sweeps, CI failure fixing and the QA sign-off gate before ship. Verifies the coder's work; never writes product code and never signs off its own changes.


---

## Plugin: `qa`

**9 skill(s):**

- [`ci-failure-fixing`](skills/ci-failure-fixing.md)
- [`verification-bug-fixing`](skills/verification-bug-fixing.md)
- [`use-case-e2e-score-to-max`](skills/use-case-e2e-score-to-max.md)
- [`journey-walking`](skills/journey-walking.md)
- [`sweep-pre-launch`](skills/sweep-pre-launch.md)
- [`qa-agent-soul`](skills/qa-agent-soul.md)
- [`sign-off-giving`](skills/sign-off-giving.md)
- [`test-architecture-rules`](skills/test-architecture-rules.md)
- [`test-suite-auditing`](skills/test-suite-auditing.md)
