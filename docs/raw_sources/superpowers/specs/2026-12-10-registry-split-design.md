# Split the registry out of the router: `registry`

## Intent
Every plugin reaches `shared` (and every other module) only through the registry. Today the registry lives inside `router`, so every plugin's one required row points at the orchestrator and the router is the root, not a peer. The user wants the registry split from the router so the router is an ordinary plugin and the neutral root is the registry alone. This also makes restoring the `ctpo` name an isolated rename.

## Goals
- New plugin `registry` holds the registry (alias table, modules map) and the repo vocabulary. It depends on nothing.
- Every other plugin, the router included, has exactly one required `registry` row pointing at `registry`.
- `router` keeps only the orchestrator: agent, `issue-assigning`, `manager-onboard`, its dependencies skill.

## Non-goals
- No rename of the router in this change (a later, separate decision: `ctpo`).
- No change to alias semantics, capability/knowledge typing, control, reporting or `shared` contents.
- The paused `adapters` plugin is rebased onto this afterwards, not part of it.

## Anti-goals
- A third place with alias definitions; the registry stays the single table.
- The router exempt from the name scanner (only `registry` is exempt).

## Constraints
- Dependencies skills do not name `references/...` (case 23); SKILL.md under 9.5 KB.
- Skill text uses alias words, never plugin names, outside the registry plugin and dependencies skills.
- History files keep old names; the changelog gets a migration note.

## Approaches
1. **New `registry` plugin (chosen by the user).** The root is neutral; the router is a peer. Costs one more plugin (12 now) and a move like #162 in reverse.
2. Keep the registry in the router and only document it: rejected by the user.
3. Move the registry into `shared`: makes shared the root and mixes rules with resolution; rejected.

## Design
- Moves: `router-registry` becomes `registry` (map, `references/registry.md`, `references/modules.md`); `router-repo-concepts` becomes `registry-repo-concepts`; `registry-dependencies` is new (depends on nothing); `router-dependencies` keeps its Provides and gains the one `registry` row pointing at `registry`.
- Registry rows: `registry` and `repo-vocabulary` point at `registry` (`registry`, `registry-repo-concepts`); the `router` row stays with `router`. Every dependencies skill's row reads `| registry | registry | skill registry | required |`.
- Tests: cases 33 and 34 name `registry` as the registry plugin and the only plugin that depends on nothing; the router is checked like every other plugin; the scanner exempts the `registry` plugin only (narrow exemptions on router skills are removed); plugin count checks and `tests/lib.sh` list `registry`.
- Manifests: `registry` 0.1.0 (3 locations), `router` minor bump; `create_manifests.py`, README, CONTRIBUTING, ARCHITECTURE, FEATURE_MAP, `skills.md`, wiki org-model, changelog, chart.
- `modules.md` currently has duplicate `router` and `shared` sections left by earlier merges; the move cleans them up.

## Left to the builder
Exact sed order, the eval and cases.tsv rows for the moved skills, test assertion wording.
