# Guard hooks

## Guard hooks

# Ports and adapters (`leo-manager-entry` + `leo-infra-adapters`)

How a skill reaches an outside tool (issue tracker, support inbox, error monitor) without naming the vendor or its CLI. The adapter is a library, not an agent: it translates a port operation to a command and holds no judgement, brief or report; the orchestrator is its only caller when roles are dispatched.

## The idea
`leo-manager-entry` hosts the ports and is independent: it depends on no module and names none. The registry in `leo-manager-entry` only points callers at it; the vendor is injected by the repo's vocabulary key.

- A **port** is a vendor-neutral set of operations, such as `tracker`: get-issue, list-issues, save-issue, save-comment and so on. A skill says "the `tracker` dependency" and uses those operation names.
- An **adapter** binds one port to one product's CLI or script (Linear for `tracker`, Sentry for `error-monitor`, `fin` for `support-inbox`); every current adapter is CLI-first. The adapter is the only place command names, connection steps and vendor quirks live. If a future adapter ever binds MCP tools instead, those names live there too.
- The repo chooses the adapter through the vocabulary key it already has (`Tracker`, `Support inbox`, `Error monitoring`). Swapping vendor means one new adapter skill and one changed key; no role skill changes.

## How a call resolves
1. A role skill says "the `tracker` dependency" (a capability alias, optional).
2. The registry row for `tracker` names the plugin `leo-manager-entry` (the registry never names a skill for a capability).
3. The registry in `leo-manager-entry` has a `## Provides` table that maps `tracker` to the port skill `leo-adapters-tracker`.
4. The port skill lists the operations and a table "`Tracker` value to adapter skill". It reads the repo's `Tracker` key straight from the repo's vocabulary (CLAUDE.md `Repo values`), so the plugin needs no other module.
5. The adapter skill (for example `leo-infra-adapters-linear`) maps each operation to a tool and carries `allowed-tools` for the read-only ones.

If no adapter is bound (key unset, vendor not listed, plugin not installed), the skill follows the registry's optional rule: say which dependency is missing, skip the step, and work from the data the user pastes.

## Permissions
- An adapter's `allowed-tools` lists only read-only tools. Writes (save-issue, save-comment, create-article, update-article, update-issue) are never allowlisted and always prompt.
- A skill's `allowed-tools` applies while that skill is active, so the adapter skill must be the one loaded when the call is made.
- Current adapters allowlist read-only `Bash(...)` commands; writes are never allowlisted and always prompt. An MCP-bound adapter would allowlist its server's read tools the same way.

## Rules
- MCP tool names (`mcp__`) appear only in `leo-infra-adapters` (the test `tests/cases/29-capability-wording.sh` and `tests/allowlist-claude-terms.txt` enforce it).
- Role agents and the entry shell name no tool and no adapter skill; they use the port alias.
- Vendor words in role skills (Linear conventions such as `<KEY>-NNN`) may stay; tool permissions, connection steps and per-tool traps move to the adapter's `references/mechanics.md`.

## Add an adapter for a new product (same port)
1. Create `plugins/leo-infra-adapters/skills/leo-repo-adapter-<product>/SKILL.md`: description "Use when the repo's `<Key>` is <Product>...", `allowed-tools` with the read-only tools, a table "port operation to tool", a Permissions section, and `references/mechanics.md` for traps.
2. Add the product to the port skill's table ("`<Key>` value to adapter skill").
3. Add `eval/leo-repo-adapter-<product>-eval.sh`, a row in `scripts/evals/cases.tsv` (then `python3 -I scripts/evals/generate-cases.py`), rows in `docs/raw_sources/skills.md` and the plugin's section of `modules.md`, and the SKILL.md path in `tests/allowlist-claude-terms.txt` if its body names `mcp__`.
4. Run `bash tests/run.sh`; tests/cases/34-registry.sh` checks that every adapter a port names exists.

## Add a new port
1. Add a capability row to the registry (`registry.md`): `| <alias> | capability | leo-infra-adapters | - | optional |`.
2. Add a `## Provides` row in `leo-manager-entry`'s registry mapping the alias to the new port skill.
3. Write the port skill (operations table with read or write kind, adapter table, fallback line) and at least one adapter.
4. Make a caller use "the `<alias>` dependency"; never name an MCP tool outside `leo-adapters`.

## What is deliberately not here
- No adapter for ActiveCampaign (it had no consumer; add one with the steps above when a skill needs it).
- The vendor conventions inside role skills (issue body format, wiki structure) are product method, not adapter content.

## Who calls an adapter
- When roles are dispatched, only the orchestrator (`leo-manager-entry`) calls the adapters. It reads what the task needs through the port and puts it in an `Outside data` section of the brief; the role returns the changes it wants under `Outside requests` in its report; the orchestrator applies them and ends its report with an `Outside writes` log.
- The person is asked, naming the requesting agent, before a delete, more than 5 changes in one run, a target the brief did not name, or a port with no adapter.
- A skill run directly by the person in the main session still calls the port itself, as in "How a call resolves" above.
- Role agents and role skills carry no outside tool; test `tests/cases/36-outside-requests.sh` enforces it. The rule is in the entry's `references/outside-requests.md`.
- Agent permissions: roles hold no outside tool. Agents without the browser carry `disallowedTools: mcp__*`; agents that list the browser (`mcp__claude-in-chrome__*`) list no other MCP server, since the deny would block the browser. `leo-manager-entry`'s `tools:` line likewise carries only the browser MCP — adapters are reached through Bash plus the adapter skill's read-only `allowed-tools`, and writes prompt. Test case 36 enforces this shape, including that any future MCP-bound adapter's server appears in `leo-ctpo`'s tools line.

- All current adapters are CLI-first (`linear`, `sentry-cli`, `fin`, `ctx7`, REST scripts in the adapter's `scripts/`); vendor MCP servers can be denied access (Sentry 403), the CLIs use the developer's own login.


---

## Plugin: `leo-infra-adapters`

**9 skill(s):**

- [`leo-adapters-airtable`](skills/leo-adapters-airtable.md)
- [`leo-adapters-claude-artifact`](skills/leo-adapters-claude-artifact.md)
- [`leo-adapters-intercom`](skills/leo-adapters-intercom.md)
- [`leo-adapters-launchdarkly`](skills/leo-adapters-launchdarkly.md)
- [`leo-adapters-linear`](skills/leo-adapters-linear.md)
- [`leo-adapters-posthog`](skills/leo-adapters-posthog.md)
- [`leo-adapters-sentry`](skills/leo-adapters-sentry.md)
- [`leo-adapters-slack`](skills/leo-adapters-slack.md)
- [`leo-adapters-vocabulary`](skills/leo-adapters-vocabulary.md)
