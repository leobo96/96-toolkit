# leo-ci-failure-fixing

## leo-ci-failure-fixing

# leo-ci-failure-fixing

Use when CI is failing on a PR or branch, or when reading the advisory CI results of a pushed commit, diagnosing each failing shard in parallel, fixing only new failures and verifying on CI only. Argument `watch` only watches the running CI.

Plugin: `leo-domain-qa`
User-invocable: false
Allowed tools: ''

## Source
Location: `plugins/leo-domain-qa/skills/leo-ci-failure-fixing`

## Capabilities

See `SKILL.md` frontmatter `capabilities` block for inputs, outputs, preconditions, effects, and eval.

## References
- [SKILL.md](plugins/leo-domain-qa/skills/leo-ci-failure-fixing/SKILL.md)
- [ci-diagnosis-execution.md](plugins/leo-domain-qa/skills/leo-ci-failure-fixing/references/ci-diagnosis-execution.md)
- [triage-sweep.md](plugins/leo-domain-qa/skills/leo-ci-failure-fixing/references/triage-sweep.md)
- [watch.md](plugins/leo-domain-qa/skills/leo-ci-failure-fixing/references/watch.md)
- [leo-ci-failures.py](plugins/leo-domain-qa/skills/leo-ci-failure-fixing/scripts/leo-ci-failures.py)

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
