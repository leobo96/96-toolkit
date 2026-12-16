# Start

Add the marketplace once, then install only the plugins you need. Each plugin installs on its own; nothing forces the whole toolkit on a repo.

## 1. Add the marketplace

```
claude plugin marketplace add leobo96/96-toolkit
```

From a local checkout instead: `claude plugin marketplace add <path-to-this-repo>`. A local-path marketplace serves the working tree, so uncommitted edits go live; do not combine it with `--plugin-dir` for the same plugin.

## 2. Install a first plugin

```
claude plugin install qa@96-toolkit --scope user
```

`qa` is a good first install: independent verification, journey walks, the sign-off gate before ship. Repeat per plugin, or read the index and pick by problem.

## 3. Prerequisite: superpowers

The `superpowers` plugin is required. Routing, debugging and verification steps invoke its skills directly; no fallback copies ship here. Install it alongside the first 96 Toolkit plugin, or those steps will stop and say what is missing.

## Paid, owner-only, free

- A piece marked with an asterisk after its name is paid. The footnote `* some pieces are paid` appears on every index; a marker appears only where a piece is actually declared paid.
- `admin` is owner-only: the owner's commands and preferences, listed in the index with an `owner` note instead of an install command. Owner-only is not paid and never uses the asterisk.
- Everything else in the index installs as shown.

## Coming from the old names

The marketplace and every plugin, skill and agent dropped the old `leo-` prefix (for example `leo-domain-qa` is now `qa@96-toolkit`). Existing installs do not migrate across the marketplace rename: remove the old marketplace, add this repo again, and reinstall the plugins you use. Old wiki links redirect to the new pages; `scripts/renames.tsv` in the repository records every old name.

## Outside Claude Code

`index.json` at the repository root is the generated, machine-readable projection of the registry: aliases, module kinds, skills, commands and agents, with paths. Read it through `scripts/toolkit.py list|resolve|show`, then read the plain `SKILL.md` files it points at. The guard hooks are wired for Claude Code; elsewhere they are documentation, not enforcement.

## Contributing

Tests, evals and releasing are repository matters, not install matters: see `CONTRIBUTING.md` and `tests/run.sh` in the repo.
