# qa

## qa

# qa (0.1.0)

Quality assurance skills catalogue: independent verification, test architecture, QA sign-off gate.

Source: `./plugins/qa`

## Skills (7)

- [`ci-failure-fixing`](skills/ci-failure-fixing.md) — Use when CI is failing on a PR or branch, or when reading the advisory CI results of a pushed commit, diagnosing each failing shard in parallel, fixing only new failures and verifying on CI only. Argument `watch` only watches the running CI.
- [`debug-bug-fix-verification`](skills/debug-bug-fix-verification.md) — Use when asked to fix or investigate a bug or failing test, to prove something exists, is still used or is gone (a repo-wide search, logs, data), or before claiming work is done, fixed or passing (typecheck, lint, tests, UI checks).
- [`journey-walk`](skills/journey-walk.md) — Use when a feature with a purchase, redeem, sign-up, invite or transactional email is planned, finished or about to be promoted; walks every persona from each entry point to its end state on a deployed stage. Report-only.
- [`pre-launch-sweep`](skills/pre-launch-sweep.md) — Use when a web app is about to launch or a release needs a pre-launch sweep across accessibility, performance, mobile, forms, states, motion, theming, content and marketing, fixing what a diff can fix and listing what needs a device or a human.
- [`sign-off`](skills/sign-off.md) — Use when asked to sign off a PR before shipping to prod — independent QA verification that the change is tested, verified, and safe to release. Blocks ship until QA signs off.
- [`test-architecture-rules`](skills/test-architecture-rules.md) — Use when writing, reviewing or restructuring tests - vitest, Playwright UI/e2e specs, spies and mocks, choosing the test layer, or converting a file from interaction assertions (toHaveBeenCalledWith) to result assertions. Result-over-interaction and layer rules.
- [`test-suite-audit`](skills/test-suite-audit.md) — Use when auditing or speeding up a test suite (strategy, CI speed, flaky tests, import-time slowness, scoring a large UI/e2e corpus), or when CI shows red UI/e2e specs after merges and the specs a merged change may have broken must be found.


---

## Plugin: `qa`

**8 skill(s):**

- [`ci-failure-fixing`](skills/ci-failure-fixing.md)
- [`debug-bug-fix-verification`](skills/debug-bug-fix-verification.md)
- [`e2e-score-to-max`](skills/e2e-score-to-max.md)
- [`journey-walk`](skills/journey-walk.md)
- [`pre-launch-sweep`](skills/pre-launch-sweep.md)
- [`sign-off`](skills/sign-off.md)
- [`test-architecture-rules`](skills/test-architecture-rules.md)
- [`test-suite-audit`](skills/test-suite-audit.md)
