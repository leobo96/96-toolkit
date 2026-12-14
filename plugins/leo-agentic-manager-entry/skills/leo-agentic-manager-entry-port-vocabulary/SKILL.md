---
name: leo-agentic-manager-entry-port-vocabulary
description: Use when a skill or agent names a repo-specific concept such as the base branch, tracker, error-monitoring tool, typecheck command or a policy key, or when a key it needs is not defined in the repo's CLAUDE.md.
allowed-tools: ''
---

# Port vocabulary

Skills in this plugin name concepts (`Base branch`, `Tracker`, `Typecheck command`), never products (Linear, Sentry, pnpm, `staging`). The repo binds each concept to its own tool or value once, so the same skill works in any repo. Terms are defined in the adapter vocabulary (`leo-repo-adapters-vocabulary`), which is the single source of truth used by the manager entry.

## Where a value comes from

1. The `## Orchestrator` section of the repo's instructions file (`AGENTS.md`, else `CLAUDE.md`), as `- **Key:** value` lines.
2. `.claude/repo-values.json`, a flat `{"Key": "value"}` map for the rest.
3. Nothing: stop and ask if the key is undefined.

## A key is undefined

Never guess a tool, a branch or a command from habit. Look for evidence in the repo, then ask once with ask-user: 2-4 candidate values with the best-evidenced first, plus Other. Save it in the repo's vocabulary or `.claude/repo-values.json` and carry on.
