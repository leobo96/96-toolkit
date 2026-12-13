# Concept table

One row per concept: what it means, the key a repo defines, and an example value. A skill cites the concept (the key in backticks), never a product. Protocol for an undefined key: `SKILL.md`.

| Concept | Key | Example value |
|---|---|---|

Termini del repository e chiavi del vocabolario sono definiti nell'adapter vocabulary (`leo-repo-adapters-vocabulary`, `plugins/leo-repo-adapters/skills/leo-repo-adapters-vocabulary/references/concepts.md`). Questo plugin (`leo-agentic-manager-entry-port-vocabulary`) non mantiene un concept table separato: risolve ogni termine attraverso l'adapter vocabulary. Il manager entry usa l'adapter vocabulary come unica fonte di verità per i termini del repository.

## Policy keys

How the repo wants a behavior to run. Each has a default, so an undefined policy key never stops a skill; a repo sets one only to change it.

|| Concept | Key | Values (default first) |
|---|---|---|---|
|| When the root typecheck runs | `Typecheck policy` | `gates` (filtered while iterating, root `Typecheck command` at ship, pre-PR and rebase), `pre-push hook` (the agent never runs the root check), `every change` ||
|| Whether the agent waits on CI | `CI wait policy` | `advisory` (push, arm one watch, start the next task), `wait` (stop until CI is green) ||
|| Where the feature map lives | `Feature map` | `FEATURE_MAP.md` ||
|| How many subagents the Safe budget allows | `Safe agent cap` | `1`, any number ||
|| UI PR screenshots | `UI PR screenshot policy` | `never` (end the report with an offer), `before-after` (capture before and after at stated widths) ||
|| Persistence store | `Database` | `DynamoDB` ||
|| Infrastructure-as-code tool | `IaC tool` | `SST` ||
|| Unit and integration test runner | `Test runner` | `vitest` ||
|| Browser end-to-end test runner | `E2E test runner` | `Playwright` ||
|| Runtime schema library | `Schema library` | `zod` ||
|| Linter and formatter | `Linter` | `Biome` ||
|| UI framework | `UI framework` | `React` ||
|| Web framework | `Web framework` | `Next.js` ||

## Optional keys (harness names)

Setup and the session warning do not require these. Unset, the names in `docs/raw_sources/harness-mapping.md` apply (Claude Code: `AskUserQuestion`, haiku, sonnet, opus). Set one to rename it for the harness this repo is used with; the orchestrating agent applies it to its harness mapping.

||| Concept | Key | Example value ||
|||---|---|---|---||
||| The tool that puts a question to the person with options | `Ask-user tool` | `AskUserQuestion` ||
||| Model tiers used when naming a subagent model | `Cheap model`, `Standard model`, `Strong model` | `haiku`, `sonnet`, `opus` ||
