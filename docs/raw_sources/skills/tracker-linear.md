# tracker-linear

Use when the repo's `Tracker` is Linear and a tracker operation is needed: which `linear` CLI command serves each port operation, the helper scripts for recurring queries, and the permissions.

Plugin: `adapters`
User-invocable: false
Allowed tools: 'Bash(linear issue query:*), Bash(linear issue view:*), Bash(linear issue comment list:*), Bash(linear issue mine:*), Bash(linear team:*), Bash(linear cycle:*), Bash(linear user:*), Bash(linear project:*), Bash(linear label:*), Bash(linear auth whoami:*), Bash(linear schema:*)'

## Source
Location: `plugins/integrations/skills/tracker-linear`

## Capabilities

See `SKILL.md` frontmatter `capabilities` block for inputs, outputs, preconditions, effects, and eval.

## References
- [SKILL.md](plugins/integrations/skills/tracker-linear/SKILL.md)
- [mechanics.md](plugins/integrations/skills/tracker-linear/references/mechanics.md)
- [create-issue.sh](plugins/integrations/skills/tracker-linear/scripts/create-issue.sh)
- [find-duplicates.sh](plugins/integrations/skills/tracker-linear/scripts/find-duplicates.sh)
- [my-open.sh](plugins/integrations/skills/tracker-linear/scripts/my-open.sh)