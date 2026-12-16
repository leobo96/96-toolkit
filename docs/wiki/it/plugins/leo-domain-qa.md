# leo-domain-qa

## leo-domain-qa

# leo-domain-qa (0.1.0)

Quality assurance skills catalogue: independent verification, test architecture, QA sign-off gate.

Source: `./plugins/leo-domain-qa`

## Skills (7)

- [`leo-ci-failure-fixing`](skills/leo-ci-failure-fixing/) — Use when CI is failing on a PR or branch, or when reading the advisory CI results of a pushed commit, diagnosing each failing shard in parallel, fixing only new failures and verifying on CI only. Argument `watch` only watches the running CI.
- [`leo-debug-bug-fix-verification`](skills/leo-debug-bug-fix-verification/) — Use when asked to fix or investigate a bug or failing test, to prove something exists, is still used or is gone (a repo-wide search, logs, data), or before claiming work is done, fixed or passing (typecheck, lint, tests, UI checks).
- [`leo-journey-walk`](skills/leo-journey-walk/) — Use when a feature with a purchase, redeem, sign-up, invite or transactional email is planned, finished or about to be promoted; walks every persona from each entry point to its end state on a deployed stage. Report-only.
- [`leo-pre-launch-sweep`](skills/leo-pre-launch-sweep/) — Use when a web app is about to launch or a release needs a pre-launch sweep across accessibility, performance, mobile, forms, states, motion, theming, content and marketing, fixing what a diff can fix and listing what needs a device or a human.
- [`leo-sign-off`](skills/leo-sign-off/) — Use when asked to sign off a PR before shipping to prod — independent QA verification that the change is tested, verified, and safe to release. Blocks ship until QA signs off.
- [`leo-test-architecture-rules`](skills/leo-test-architecture-rules/) — Use when writing, reviewing or restructuring tests - vitest, Playwright UI/e2e specs, spies and mocks, choosing the test layer, or converting a file from interaction assertions (toHaveBeenCalledWith) to result assertions. Result-over-interaction and layer rules.
- [`leo-test-suite-audit`](skills/leo-test-suite-audit/) — Use when auditing or speeding up a test suite (strategy, CI speed, flaky tests, import-time slowness, scoring a large UI/e2e corpus), or when CI shows red UI/e2e specs after merges and the specs a merged change may have broken must be found.


---

## Plugin: `leo-domain-qa`

**7 skill(s):**

- [`leo-ci-failure-fixing`](skills/leo-ci-failure-fixing.md)
- [`leo-debug-bug-fix-verification`](skills/leo-debug-bug-fix-verification.md)
- [`leo-journey-walk`](skills/leo-journey-walk.md)
- [`leo-pre-launch-sweep`](skills/leo-pre-launch-sweep.md)
- [`leo-sign-off`](skills/leo-sign-off.md)
- [`leo-test-architecture-rules`](skills/leo-test-architecture-rules.md)
- [`leo-test-suite-audit`](skills/leo-test-suite-audit.md)
