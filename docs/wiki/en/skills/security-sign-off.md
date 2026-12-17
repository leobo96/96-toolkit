# security-sign-off

## security-sign-off

# security-sign-off

Use when asked to sign off a PR or release for security before shipping to prod: independent verification that ownership, data, headers and dependency risks of the change were checked. Advisory gate that runs after QA sign-off.

Plugin: `security`
User-invocable: false
Allowed tools: ''

## Source
Location: `plugins/security/skills/security-sign-off`

## Capabilities

See `SKILL.md` frontmatter `capabilities` block for inputs, outputs, preconditions, effects, and eval.

## References
- [SKILL.md](../../../plugins/security/skills/security-sign-off/SKILL.md)

---

## Plugin: `security`

**3 skill(s):**

- [`security-agent-soul`](skills/security-agent-soul.md)
- [`security-pre-launch-sweep`](skills/security-pre-launch-sweep.md)
- [`security-sign-off`](skills/security-sign-off.md)
