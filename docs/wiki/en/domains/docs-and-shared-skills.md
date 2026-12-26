# Docs & shared skills

## Docs & shared skills

# Settings installer

plugins cannot ship permissions, model or theme. `python3 scripts/setup/install-settings.py [--target PATH] [--dry-run]` sets only the leaf keys in `scripts/setup/settings/settings.template.json` (default `~/.claude/settings.json`), backs the file up before a change, writes atomically, writes nothing on a no-op or dry run, and refuses unparsable JSON, and follows a symlinked target so the link stays a link.
  `agent: souls:manager-entry` makes the tech lead the default agent of every session (the `souls` plugin must be installed at user scope). The installer itself (not the template, which carries no `env`) sets `env.CLAUDE_CODE_ARTIFACT: "1"`, which turns on the artifact tools (a launcher that sets it to 0 is overridden in new sessions). `permissions.defaultMode: auto` is a permission posture and `model`/`theme`/`editorMode` overwrite per-machine choices, so run the installer with `--dry-run` first.
  Installer backups (`settings.json.bak-<ts>`) are full copies and can contain env secrets from the original file, so delete old ones.


---

## Plugin: `documentation`

**13 skill(s):**

- [`slide-artifact-creating`](skills/slide-artifact-creating.md)
- [`use-case-curate-wiki`](skills/use-case-curate-wiki.md)
- [`decision-artifact-creating`](skills/decision-artifact-creating.md)
- [`docs-rules`](skills/docs-rules.md)
- [`handoff-giving`](skills/handoff-giving.md)
- [`librarian-builder-agent-soul`](skills/librarian-builder-agent-soul.md)
- [`librarian-reviewer-agent-soul`](skills/librarian-reviewer-agent-soul.md)
- [`rebuild-wiki`](skills/rebuild-wiki.md)
- [`use-case-docs-consistency-audit`](skills/use-case-docs-consistency-audit.md)
- [`use-case-write-docs`](skills/use-case-write-docs.md)
- [`use-case-write-support-articles`](skills/use-case-write-support-articles.md)
- [`wiki-rules`](skills/wiki-rules.md)
- [`team-message-writing`](skills/team-message-writing.md)
