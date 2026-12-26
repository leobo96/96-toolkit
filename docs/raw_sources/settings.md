# Settings installer

plugins cannot ship permissions, model or theme. `python3 scripts/setup/install-settings.py [--target PATH] [--dry-run]` sets only the leaf keys in `scripts/setup/settings/settings.template.json` (default `~/.claude/settings.json`), backs the file up before a change, writes atomically, writes nothing on a no-op or dry run, and refuses unparsable JSON, and follows a symlinked target so the link stays a link.
  `agent: souls:manager-entry` makes the tech lead the default agent of every session (the `souls` plugin must be installed at user scope). The installer itself (not the template, which carries no `env`) sets `env.CLAUDE_CODE_ARTIFACT: "1"`, which turns on the artifact tools (a launcher that sets it to 0 is overridden in new sessions). `permissions.defaultMode: auto` is a permission posture and `model`/`theme`/`editorMode` overwrite per-machine choices, so run the installer with `--dry-run` first.
  Installer backups (`settings.json.bak-<ts>`) are full copies and can contain env secrets from the original file, so delete old ones.

---

## Plugin navigation

## Plugin: `admin`

**20 skill(s):**

- [`add-rule`](skills/use-case-add-rule/)
- [`skills-organization-adding`](skills/skills-organization-adding/)
- [`backport`](skills/use-case-backport/)
- [`issue-tracker-creating`](skills/issue-tracker-creating/)
- [`curate-wiki`](skills/use-case-curate-wiki/)
- [`extract-components`](skills/use-case-extract-components/)
- [`enforcement-opportunities-finding`](skills/enforcement-opportunities-finding/)
- [`hotfix`](skills/use-case-hotfix/)
- [`init-design`](skills/use-case-init-design/)
- [`init-product`](skills/use-case-init-product/)
- [`preferences-reading`](skills/preferences-reading/)
- [`promote`](skills/use-case-promote/)
- [`retarget-branch`](skills/use-case-retarget-branch/)
- [`prompt-auditing`](skills/prompt-auditing/)
- [`ship`](skills/use-case-ship/)
- [`triage-dependabot`](skills/use-case-triage-dependabot/)
- [`triage-inbox`](skills/use-case-triage-inbox/)
- [`triage-pr-comments`](skills/use-case-triage-pr-comments/)
- [`triage-sentry-nonprod`](skills/use-case-triage-sentry-nonprod/)
- [`triage-sentry-prod`](skills/use-case-triage-sentry-prod/)

