# leo-agent-plugins

Leo's agent plugins: role agents (tech lead, product, platform, QA, security, prod-ops, DevEx), the skills they load, guard hooks and Biome GritQL lint rules.

Sixteen plugins in one marketplace (`leo-agent-plugins`), each in `plugins/<name>/`: `leo-registry`, `leo-ctpo`, `leo-shared`, `leo-comms`, `leo-guardians`, `leo-librarian`, `leo-product`, `leo-qa`, `leo-security`, `leo-platform`, `leo-prod-ops`, `leo-dev-ex`, `leo-admin`, `leo-adapters`, `leo-copywriter` (personal copy builder/reviewer, housed here for now), `leo-visual` (visual, web and slide design library). What each one holds: [FEATURE_MAP.md](FEATURE_MAP.md). Settings and installers live in `scripts/setup/`. Repo values live in each repo (Plannix: `.claude/skills/leo-working-with-plannix/`), defined against the concepts in `leo-registry-repo-concepts`.

The `superpowers` plugin is required: the routing, debugging and verification steps invoke its skills directly (no fallback copies ship here).

## Install from the local checkout
```
claude plugin marketplace add <path-to-this-repo>
claude plugin install leo-guardians@leo-agent-plugins --scope user   # repeat per plugin
```
Or install and enable all of them for a repo: `python3 scripts/setup/leo-setup.py apply --root <repo> --install-plugin all`.
A local-path marketplace serves the working tree, so uncommitted edits go live; do not combine it with `--plugin-dir` for the same plugin.

## Try it
`claude --plugin-dir plugins/<name>`

## For an agent outside Claude Code and Hermes
`leo-index.json` at the repo root is the generated, machine-readable projection of the registry: every alias (capability or knowledge), module kind, skill, command and agent, with paths. It is never edited by hand; `scripts/leo-build-index.py` regenerates it and `--check` fails when it is stale. Read it through the thin CLI:

```
python3 scripts/leo.py list [--type capability|knowledge] [--json]
python3 scripts/leo.py resolve <alias> [--json]
python3 scripts/leo.py show <alias-or-skill-or-agent> [--content]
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
