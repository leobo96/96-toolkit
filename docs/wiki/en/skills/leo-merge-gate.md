# leo-merge-gate

## leo-merge-gate

# leo-merge-gate

Use when a PR is about to be merged or landed and a verdict is needed first. Decides per PR whether to auto-merge, ask a human to review or stop, with the reason and the person to ask. Report-only until the verdict is AUTO-MERGE.

Plugin: `leo-domain-platform`
User-invocable: false
Allowed tools: ''

## Source
Location: `plugins/leo-domain-platform/skills/leo-merge-gate`

## Capabilities

See `SKILL.md` frontmatter `capabilities` block for inputs, outputs, preconditions, effects, and eval.

## References
- [SKILL.md](plugins/leo-domain-platform/skills/leo-merge-gate/SKILL.md)
- [merge-steps.md](plugins/leo-domain-platform/skills/leo-merge-gate/references/merge-steps.md)
- [verdict.md](plugins/leo-domain-platform/skills/leo-merge-gate/references/verdict.md)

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
