# port-artifact

Use when a skill has a finished HTML page (a plan, a report, a decisions page) to publish or update and must not name a host: this is the artifact port, it defines the operations and picks the adapter by the repo's `Artifacts` key, falling back to a local file when the host is not connected.

Plugin: `ports`
User-invocable: false
Allowed tools: 

## Source
Location: `plugins/ports/skills/port-artifact`

## Capabilities

See `SKILL.md` frontmatter `capabilities` block for inputs, outputs, preconditions, effects, and eval.

## References
- [SKILL.md](plugins/ports/skills/port-artifact/SKILL.md)