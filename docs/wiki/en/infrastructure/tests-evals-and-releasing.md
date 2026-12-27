# Tests, evals & releasing

## Tests, evals & releasing

# Settings installer

plugins cannot ship permissions, model or theme. `python3 scripts/setup/install-settings.py [--target PATH] [--dry-run]` sets only the leaf keys in `scripts/setup/settings/settings.template.json` (default `~/.claude/settings.json`), backs the file up before a change, writes atomically, writes nothing on a no-op or dry run, and refuses unparsable JSON, and follows a symlinked target so the link stays a link.
  `agent: souls:manager-entry` makes the tech lead the default agent of every session (the `souls` plugin must be installed at user scope). The installer itself (not the template, which carries no `env`) sets `env.CLAUDE_CODE_ARTIFACT: "1"`, which turns on the artifact tools (a launcher that sets it to 0 is overridden in new sessions). `permissions.defaultMode: auto` is a permission posture and `model`/`theme`/`editorMode` overwrite per-machine choices, so run the installer with `--dry-run` first.
  Installer backups (`settings.json.bak-<ts>`) are full copies and can contain env secrets from the original file, so delete old ones.


---

## Plugin: `dev-ex`

**17 skill(s):**

- [`analytics-tracking-auditing`](skills/analytics-tracking-auditing.md)
- [`command-skill-aliasing`](skills/command-skill-aliasing.md)
- [`dev-server-starting`](skills/dev-server-starting.md)
- [`enforcement-opportunities-finding`](skills/enforcement-opportunities-finding.md)
- [`exercise-scaffolding`](skills/exercise-scaffolding.md)
- [`feature-mapping`](skills/feature-mapping.md)
- [`git-worktrees-using`](skills/git-worktrees-using.md)
- [`monorepo-health-checking`](skills/monorepo-health-checking.md)
- [`prompt-auditing`](skills/prompt-auditing.md)
- [`questionnaire-sending`](skills/questionnaire-sending.md)
- [`repo-decluttering`](skills/repo-decluttering.md)
- [`skills-naming-rules`](skills/skills-naming-rules.md)
- [`skills-organization-adding`](skills/skills-organization-adding.md)
- [`skills-writing`](skills/skills-writing.md)
- [`text-cutting`](skills/text-cutting.md)
- [`verification-before-completing`](skills/verification-before-completing.md)
- [`wizard-script-writing`](skills/wizard-script-writing.md)
