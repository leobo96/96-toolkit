# 96 Toolkit

A dev toolkit of AI plugins by Leonardo Bonaventura. Install what you need.

Nineteen plugins in one marketplace (`96-toolkit`), each in `plugins/<name>/`: `guard`, `ports`, `application`, `common`, `admin`, `adapters`, `dev-ex`, `engineering`, `copywriting`, `documentation`, `platform`, `product`, `qa`, `security`, `visual`, `management`, `souls`, `ui-design`, `product-research`. What each one holds: [FEATURE_MAP.md](FEATURE_MAP.md). Settings and installers live in `scripts/setup/`. Repo values live in each repo (Plannix: `.claude/skills/working-with-plannix/`), defined against the concepts in `registry-repo-concepts`.

> Renamed from `leo-agent-plugins` (renames-skip): the marketplace id is now `96-toolkit` and plugin ids dropped their `leo-`/`domain-`/`infra-` prefixes (for example `leo-domain-qa` is now `qa@96-toolkit`). Existing installs do not migrate across the marketplace rename: remove the old marketplace, add this repo again, and reinstall the plugins you use.
> Skill, agent, hook and script names dropped the same prefix in a second step (for example `leo-qa` is now the `qa` agent and `leo-use-case-triage-inbox` is now `use-case-triage-inbox`); `scripts/renames.tsv` records every old name, and `scripts/apply-renames.py` rewrites a repo that vendored the old names. (renames-skip)

The `superpowers` plugin is a recommended companion, not a requirement: install it for the full workflow (`claude plugin install superpowers@claude-plugins-official`); without it, the overlapping skills carry their own fallback process.

## Install from the local checkout
```
claude plugin marketplace add <path-to-this-repo>
claude plugin install guard@96-toolkit --scope user   # repeat per plugin
```
Or install and enable all of them for a repo: `python3 scripts/setup/setup.py apply --root <repo> --install-plugin all`.
A local-path marketplace serves the working tree, so uncommitted edits go live; do not combine it with `--plugin-dir` for the same plugin.

## Try it
`claude --plugin-dir plugins/<name>`

## For an agent outside Claude Code and Hermes
`index.json` at the repo root is the generated, machine-readable projection of the registry: every alias (capability or knowledge), module kind, skill, command and agent, with paths. It is never edited by hand; `scripts/build-index.py` regenerates it and `--check` fails when it is stale. Read it through the thin CLI:

```
python3 scripts/toolkit.py list [--type capability|knowledge] [--json]
python3 scripts/toolkit.py resolve <alias> [--json]
python3 scripts/toolkit.py show <alias-or-skill-or-agent> [--content]
```

## Docs
- [Wiki](docs/wiki/README.md): curated, guided reading path (start here)
- [Feature map](FEATURE_MAP.md): every capability, its files and specs
- [Architecture](ARCHITECTURE.md): why the plugin is shaped this way (the policy/mechanism split, one payload for two harnesses)
- [Contributing](CONTRIBUTING.md): how to work in this repo (add a skill, change a rule, rename, release)
- [Layout and layers](docs/raw_sources/layout.md): what lives where (hooks, skills, agents, lint, prerequisites, tests)
- [Skills and agents](docs/raw_sources/skills.md)
- [Repo values (the vocabulary keys)](docs/raw_sources/repo-values.md)
- [Harness mapping](docs/raw_sources/harness-mapping.md): capability words, install paths and the guard contract for harnesses other than Claude Code
- [Settings installer](docs/raw_sources/settings.md)
- [Companions and prerequisites](docs/raw_sources/companions.md)
- [Authoring skills](docs/raw_sources/contributing/skill-skeletons.md) and [rule to enforcer map](docs/raw_sources/enforcement.md): see both before adding a rule, hook or skill
- [Changelog](CHANGELOG.md)
