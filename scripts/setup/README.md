# Leo setup

One-time setup of a repo for the 96 Toolkit plugins. It does five jobs, then reports what is left.

| Job | What it does | Where it writes |
|---|---|---|
| Vocabulary | Gives every repo concept (`Base branch`, `Tracker`, `Typecheck command`, ...) a value. All keys must be defined. | `AGENTS.md` (else `CLAUDE.md`) `## Orchestrator` for keys already there, `.claude/repo-values.json` for the rest |
| Prerequisites | Copies the utils, guard tests, test doubles and configs the skills assume exist, from `scripts/setup/prereqs/templates/<id>/`. Existing files are skipped. | The repo, plus `.claude/prereqs.json` for `--path` and `--ignore` choices |
| Plugins | Installs every missing plugin of the `96-toolkit` marketplace (`claude plugin install <name>@96-toolkit`) and enables each one. | User scope, plus `enabledPlugins` in the repo's gitignored `.claude/settings.local.json` (other content kept) |
| Feature map | Reports whether the feature map (`Feature map` key, fallback `FEATURE_MAP.md`) exists. Setup never builds it: an agent does, with `feature-map`. | Nothing |
| Hook check | Reports whether every guard in `plugins/guard/hooks/hooks.settings.json` is registered in `~/.claude/settings.json` or the repo's `.claude/settings.json` or `settings.local.json` (`wired`), lists the ones that are not (`missingHooks`), and flags a guard registered in more than one of those files (`duplicateHookEntries`). | Nothing. `apply --global-settings` (or `install-settings.py --hooks`) registers the hooks, in `~/.claude/settings.json` by default |

## Run it

```bash
python3 scripts/setup/setup.py            # TUI: detect, keys, prerequisites, apply
python3 scripts/setup/setup.py scan       # JSON report, writes nothing
python3 scripts/setup/setup.py apply ...  # JSON result, writes
```

Agent flags for `apply`: `--root <repo>`, `--set "Key=value"`, `--install <prereq-id>`, `--ignore <prereq-id>`, `--path "<prereq-id>=<path>"`, `--install-plugin <name|all>`, `--configure-tools` (reads the repo's gitignored `.env` and configures Slack, Airtable, `sentry-cli`, `fin` and `ldcli`; keys `SLACK_TOKEN`, `AIRTABLE_TOKEN`, `SENTRY_AUTH_TOKEN`, `INTERCOM_TOKEN`, `LD_ACCESS_TOKEN`; prints statuses, never a token; see `configure-tools.py`), `--global-settings` (also merges the settings template into `~/.claude/settings.json`: default agent `manager-entry`, model, permissions; backs the file up first), `--dry-run`.

`scan` returns `keys` (with each key's `home`), `complete`, `undefinedKeys`, `missingPrereqs`, `missingPlugins`, `pluginsNotEnabledLocally`, `hooks` and `featureMap`.

## Rules it enforces

- **Every vocabulary key needs a value.** `apply` refuses to write, with exit 1, while any key is empty. A concept that does not apply is set to `n/a - <reason>`.
- **Hot keys stay in CLAUDE.md, the rest go to `.claude/repo-values.json`**, so CLAUDE.md does not grow by 100 lines loaded into every session.
- **Re-running is safe.** A configured repo is a no-op, and `--dry-run` writes nothing.
- **Plugin steps run only with `--install-plugin`** (agent mode) or on Apply (TUI). A refused `apply` (missing keys) installs nothing.

## Files

- `setup.py`: the TUI and agent mode.
- `SKILL.md`: how an agent drives it.
- `install-settings.py`: merges the user-level settings template into `~/.claude/settings.json`.
- `link-team-skills.sh`, `orchestrator/`, `install-prerequisites/`: helpers.
- `tests/`: run with `bash tests/run.sh` from the repo root.
- The session and gate hooks live in `scripts/setup/prereqs.py`; the prerequisites they read live in `scripts/setup/prereqs/`.
