# Settings installer

plugins cannot ship permissions, model or theme. `python3 scripts/setup/install-settings.py [--target PATH] [--dry-run]` sets only the leaf keys in `scripts/setup/settings/settings.template.json` (default `~/.claude/settings.json`), backs the file up before a change, writes atomically, writes nothing on a no-op or dry run, and refuses unparsable JSON, and follows a symlinked target so the link stays a link.
  `agent: souls:manager-entry` makes the tech lead the default agent of every session (the `souls` plugin must be installed at user scope). The installer itself (not the template, which carries no `env`) sets `env.CLAUDE_CODE_ARTIFACT: "1"`, which turns on the artifact tools (a launcher that sets it to 0 is overridden in new sessions). `permissions.defaultMode: auto` is a permission posture and `model`/`theme`/`editorMode` overwrite per-machine choices, so run the installer with `--dry-run` first.
  Installer backups (`settings.json.bak-<ts>`) are full copies and can contain env secrets from the original file, so delete old ones.

---

## Plugin navigation

## Plugin: `admin`

**20 skill(s):**

- [`add-rule`](skills/add-rule/)
- [`skills-organization-adding`](skills/skills-organization-adding/)
- [`backport`](skills/backport/)
- [`issue-tracker-creating`](skills/issue-tracker-creating/)
- [`curate-wiki`](skills/curate-wiki/)
- [`extract-components`](skills/extract-components/)
- [`enforcement-opportunities-finding`](skills/enforcement-opportunities-finding/)
- [`hotfix`](skills/hotfix/)
- [`init-design`](skills/init-design/)
- [`init-product`](skills/init-product/)
- [`preferences-reading`](skills/preferences-reading/)
- [`promote`](skills/promote/)
- [`retarget-branch`](skills/retarget-branch/)
- [`prompt-auditing`](skills/prompt-auditing/)
- [`ship`](skills/ship/)
- [`triage-dependabot`](skills/triage-dependabot/)
- [`triage-inbox`](skills/triage-inbox/)
- [`triage-pr-comments`](skills/triage-pr-comments/)
- [`triage-sentry-nonprod`](skills/triage-sentry-nonprod/)
- [`triage-sentry-prod`](skills/triage-sentry-prod/)

