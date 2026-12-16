# leo-use-case-triage-dependabot

Use when asked to triage open Dependabot PRs, giving one verdict per PR (READY, NEEDS-WORK or BLOCK) from the manifest diff, pin leaks, hazard packages and CI by head SHA. Report-only; needs `Base branch` and `Package manager`.

Plugin: `leo-application`
User-invocable: false
Allowed tools: ''

## Source
Location: `plugins/leo-application/skills/leo-use-case-triage-dependabot`

## Capabilities

See `SKILL.md` frontmatter `capabilities` block for inputs, outputs, preconditions, effects, and eval.

## References
- [SKILL.md](plugins/leo-application/skills/leo-use-case-triage-dependabot/SKILL.md)
- [triage-dependabot-execution.md](plugins/leo-application/skills/leo-use-case-triage-dependabot/references/triage-dependabot-execution.md)
- [triage-dependabot.py](plugins/leo-application/skills/leo-use-case-triage-dependabot/scripts/triage-dependabot.py)