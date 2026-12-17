# use-case-triage-inbox

## use-case-triage-inbox

# use-case-triage-inbox

Use when asked to triage CI, error monitoring, support inbox and Linear inbox together. Opens tracker umbrella issue with 3-line TL;DR plus one table per inbox, root-causes every item, specs rest as related issues, then stops. Never implements.

Plugin: `application`
User-invocable: false
Allowed tools: ''

## Source
Location: `plugins/application/skills/use-case-triage-inbox`

## Capabilities

See `SKILL.md` frontmatter `capabilities` block for inputs, outputs, preconditions, effects, and eval.

## References
- [SKILL.md](../../../plugins/application/skills/use-case-triage-inbox/SKILL.md)
- [triage-inbox-execution.md](../../../plugins/application/skills/use-case-triage-inbox/references/triage-inbox-execution.md)
- [intercom_pull.py](../../../plugins/application/skills/use-case-triage-inbox/scripts/intercom_pull.py)

---

## Plugin: `triage`

**6 skill(s):**

- [`use-case-nonprod-error-triage`](skills/use-case-nonprod-error-triage.md)
- [`use-case-prod-error-resolution`](skills/use-case-prod-error-resolution.md)
- [`use-case-prod-error-triage`](skills/use-case-prod-error-triage.md)
- [`use-case-triage-dependabot`](skills/use-case-triage-dependabot.md)
- [`use-case-triage-inbox`](skills/use-case-triage-inbox.md)
- [`use-case-triage-pr-comments`](skills/use-case-triage-pr-comments.md)
