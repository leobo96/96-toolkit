# pr-hygiene-gate

## pr-hygiene-gate

# pr-hygiene-gate

Use when running the pre-PR hygiene gate before opening or updating a PR, or linting a PR body (number or file path) - typecheck, lint and dead-code commands, git state, a reviewer pass and PR body checks; report only, fixes nothing.

Plugin: `platform`
User-invocable: false
Allowed tools: 

## Source
Location: `plugins/platform/skills/pr-hygiene-gate`

## Capabilities

See `SKILL.md` frontmatter `capabilities` block for inputs, outputs, preconditions, effects, and eval.

## References
- [SKILL.md](../../../plugins/platform/skills/pr-hygiene-gate/SKILL.md)
- [pr-body.md](../../../plugins/platform/skills/pr-hygiene-gate/references/pr-body.md)
- [pre-pr-execution.md](../../../plugins/platform/skills/pr-hygiene-gate/references/pre-pr-execution.md)
- [review-bot-comments.md](../../../plugins/platform/skills/pr-hygiene-gate/references/review-bot-comments.md)
- [shortcut-debt.md](../../../plugins/platform/skills/pr-hygiene-gate/references/shortcut-debt.md)
- [stale-pr-triage.md](../../../plugins/platform/skills/pr-hygiene-gate/references/stale-pr-triage.md)

---

## Plugin: `platform`

**8 skill(s):**

- [`git-flow-release`](skills/git-flow-release.md)
- [`merge-gate`](skills/merge-gate.md)
- [`persisted-schema-migration`](skills/persisted-schema-migration.md)
- [`platform-agent-soul`](skills/platform-agent-soul.md)
- [`pr-hygiene-gate`](skills/pr-hygiene-gate.md)
- [`preflight-checks`](skills/preflight-checks.md)
- [`satellite-app-linking`](skills/satellite-app-linking.md)
- [`sst-stage-ops`](skills/sst-stage-ops.md)
