# merge-gate

## merge-gate

# merge-gate

Use when a PR is about to be merged or landed and a verdict is needed first. Decides per PR whether to auto-merge, ask a human to review or stop, with the reason and the person to ask. Report-only until the verdict is AUTO-MERGE.

Plugin: `platform`
User-invocable: false
Allowed tools: ''

## Source
Location: `plugins/platform/skills/merge-gate`

## Capabilities

See `SKILL.md` frontmatter `capabilities` block for inputs, outputs, preconditions, effects, and eval.

## References
- [SKILL.md](../../../plugins/platform/skills/merge-gate/SKILL.md)
- [merge-steps.md](../../../plugins/platform/skills/merge-gate/references/merge-steps.md)
- [verdict.md](../../../plugins/platform/skills/merge-gate/references/verdict.md)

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
