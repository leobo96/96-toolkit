# Settings installer

plugins cannot ship permissions, model or theme. `python3 scripts/setup/leo-install-settings.py [--target PATH] [--dry-run]` sets only the leaf keys in `scripts/setup/settings/leo-settings.template.json` (default `~/.claude/settings.json`), backs the file up before a change, writes atomically, writes nothing on a no-op or dry run, and refuses unparsable JSON, and follows a symlinked target so the link stays a link.
  `agent: leo-manager-entry:leo-manager-entry` makes the tech lead the default agent of every session (the `leo-manager-entry` plugin must be installed at user scope). `permissions.defaultMode: auto` is a permission posture and `model`/`theme`/`editorMode` overwrite per-machine choices, so run the installer with `--dry-run` first.
  Installer backups (`settings.json.bak-<ts>`) are full copies and can contain env secrets from the original file, so delete old ones.

---

## Plugin navigation

## Plugin: `leo-infra-administration`

**20 skill(s):**

- [`leo-add-rule`](skills/leo-add-rule/)
- [`leo-add-skills-to-organization`](skills/leo-add-skills-to-organization/)
- [`leo-backport`](skills/leo-backport/)
- [`leo-create-tracker-issue`](skills/leo-create-tracker-issue/)
- [`leo-curate-wiki`](skills/leo-curate-wiki/)
- [`leo-extract-components`](skills/leo-extract-components/)
- [`leo-find-enforcement-opportunities`](skills/leo-find-enforcement-opportunities/)
- [`leo-hotfix`](skills/leo-hotfix/)
- [`leo-init-design`](skills/leo-init-design/)
- [`leo-init-product`](skills/leo-init-product/)
- [`leo-preferences`](skills/leo-preferences/)
- [`leo-promote`](skills/leo-promote/)
- [`leo-retarget-branch`](skills/leo-retarget-branch/)
- [`leo-session-prompt-audit`](skills/leo-session-prompt-audit/)
- [`leo-ship`](skills/leo-ship/)
- [`leo-triage-dependabot`](skills/leo-triage-dependabot/)
- [`leo-triage-inbox`](skills/leo-triage-inbox/)
- [`leo-triage-pr-comments`](skills/leo-triage-pr-comments/)
- [`leo-triage-sentry-nonprod`](skills/leo-triage-sentry-nonprod/)
- [`leo-triage-sentry-prod`](skills/leo-triage-sentry-prod/)

