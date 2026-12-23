# Oxlint JS plugins

Copied from the Plannix repo (`oxlint-plugins/`, 17 Dec 2026). Rules are written against the Oxlint JS plugin API (ESLint-compatible `create(context)` visitors), loaded through `jsPlugins` in `.oxlintrc.json`.

| File | Holds |
|---|---|
| `index.mjs` | Plugin entry: `meta.name` `plannix` (rename it when you adopt the pack) and the merged `rules` map |
| `plugin2.mjs`, `plugin3.mjs` | Ports of former Biome GritQL rules plus later rules |
| `hallmark.mjs` | Design-floor rules (`no-transition-all`, `no-layout-animation`, ...) |
| `native-ports.mjs` | Rules ported natively from Biome built-ins |
| `italian-copy-json.mjs`, `italian-copy-host.ts` | `italian-copy-json`: flags English UI copy in Italian JSON dictionaries |
| `__fixtures__/` | `bad` / `good` fixtures for the rules that have a folder; `tests/run.sh` runs them when `OXLINT` points to a binary |

Use:
```json
{ "jsPlugins": [{ "name": "plannix", "specifier": "./oxlint-plugins/index.mjs" }],
  "rules": { "plannix/<rule>": "error" } }
```

`no-db-raw`, `no-handler-logging` and `no-story-meta-title` usually meet a large backlog: switch them off in `overrides[].files` for the files that already break them, so only new code is checked.

Some rules are Plannix-specific (names, paths, vocabulary). Read a rule before registering it and scope it with `overrides[].files`.
