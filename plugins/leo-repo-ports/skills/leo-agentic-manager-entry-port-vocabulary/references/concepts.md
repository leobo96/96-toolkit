# Concept table

One row per concept: what it means, the key a repo defines, and an example value. A skill cites the concept (the key in backticks), never a product. Protocol for an undefined key: `SKILL.md`.

| Concept | Key | Example value |
|---|---|---|
| Where feature PRs land | `Base branch` | `staging` |
| Receives every base merge | `Integration branch` | `dev` |
| Production ships from | `Release branch` | `master` |
| Issue tracker and its key | `Tracker`, `Tracker key` | `Linear`, `DEV` |
| Statuses only a human sets: no skill changes or proposes them | `Human-only statuses` | `Released Prod / Completed` |
| Error-monitoring tool | `Error monitoring` | `Sentry` |
| Paths whose change triggers a backend deploy | `Backend paths` | `apps/api/**, infra/**` |
| Error-monitoring org, environments and excluded projects | `Error monitoring org`, `Prod environments`, `Non-prod environments`, `Excluded projects` | `acme`, `prod, vercel-production`, `staging, dev`, `legacy-app` |
| A repo script that does the triage | `Triage script` | `node scripts/triage.mjs` |
| Product analytics tool, its projects and the repo's event rules | `Analytics`, `Analytics projects`, `Tracking guidelines` | `Mixpanel`, `prod 123, non-prod 456`, `docs/TRACKING.md` |
| Domain ownership rules a spec must respect | `Domains` | `billing owns payments; sales views live in internal web` |
| Support inbox, its knowledge reference and ids | `Support inbox`, `Product knowledge`, `Support knowledge ids` | `Intercom`, `docs/product-model.md`, `wrapper skill` |
| Status an issue gets after the base merge, and the bug-backlog project | `Status after base merge`, `Bug backlog project` | `Released Staging`, `Zero Bug Backlog` |
| Local quality gates | `Typecheck command`, `Related-test command` | `pnpm check`, `pnpm test` |
| Where infra commands run, the infra build command and the cloud region | `Infra directory`, `Infra build command`, `Cloud region` | `infra`, `sst build --stage <stage>`, `eu-central-1` |
| Language of issues and product pages | `Issue language` | `Italian` |
| How to confirm a release deployed | `Release deploy checks` | `workflow deploy-prod.yml; deployment Production` |
| Which cloud account a task needs | `Cloud account check` | `aws sts get-caller-identity --query Account --output text` |
| API client that holds the endpoint requests, and the folder it keeps them in (Bruno, Hurl, Postman or plain `.http`) | `API client`, `API client path` | `Bruno`, `bruno` |
| Web source directory | `Web source path` | `apps/web/src` |
| E2E spec directory | `E2E spec path` | `apps/web/e2e/ui` |
| Persisted data store and its read-only access | `Data store` | `DynamoDB; read-only profile in personal memory` |
| Identity stores to cross-check users | `Identity stores` | `BetterAuth Postgres, Cognito` |
| Window to quarantine a flaky test, where catches are logged, and the marker for critical journeys | `Flaky quarantine window`, `Test catch log`, `Critical journeys marker` | `24 hours`, `.docs/raw-sources/web/test-catch-log.md`, `@critical tag` |
| Persisted query-cache allowlist and the e2e fault helpers | `Persisted cache allowlist`, `Network fault helpers` | `query-persist-allowlist.ts`, `e2e/_fixtures/network-faults.ts` |
| Check that every fetching surface has a `Loading` story | `Loading story check` | `pnpm skeleton-stories` |
| Hook components call to emit analytics events | `Tracking hook` | `useTracking()` |
| Wiki folder, index file, raw sources, language, layout, external sources and protected paths | `Wiki directory`, `Wiki index file`, `Wiki raw sources`, `Wiki language`, `Wiki layout`, `Wiki external sources`, `Wiki protected paths` | `.docs/wiki/`, `WIKI.md`, `.docs/raw-sources/**`, `Italian` |
| Wiki page style | `Wiki page style` | presentation: title, standfirst sentence, Mermaid chart, 3-5 sentence-case bullets, no long paragraphs |
| Where DDD modules live, the folder of server functions and the import alias | `Module root`, `Server functions folder`, `Import alias` | `src/lib`, `src/server`, `#/` |
| Which coder owns which paths, extra inputs for UI-diff reviews and the deploy environments | `Routing`, `Review inputs for UI diffs`, `Environments` | `apps/web → frontend coder`, `leo-ui-designer doc and screenshots`, `dev, staging, prod` |
| Where worktrees live (default `<repo root>/.claude/worktrees`) and what a new one needs | `Worktrees folder` | `.claude/worktrees` |
| Catch-all tracker project for CI, tooling and housekeeping PRs | `Housekeeping project` | `Chores` |
| Folder for specs and plans (gitignored, never committed) | `Plans folder` | `.docs/plans-local/` |
| Dev servers the setup starts | `Dev servers` | `localhost:5175` |
| Local environment files | `Local env files` | `.env, .env.local` |
| Dev server preflight check | `Dev server preflight` | `pnpm check` |
| Command to install dependencies | `Install command` | `pnpm install` |
| Team chat platform | `Team chat` | `Slack` |
| Thread title format for chat posts | `Thread title format` | `[PR <n>] <title>` |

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
