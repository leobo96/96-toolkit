---
name: leo-e2e-score-to-max
description: Use when asked to raise a large Playwright e2e corpus (hundreds of specs, thousands of tests) to the maximum score on the five-criteria rubric, or to rescore it and publish the audit. The fastest process from the Plannix wave-2 work (check every edit against the source and the trap list before spending a test run), what worked and what did not, Leo's preferences (raise the max first, decisions by question, reuse the design system), and when spawning agents is worth it.
---

# E2E score to max (personal)

Process for taking a big Playwright corpus from "many rows below 10" to the cap, in the least wall-clock time. Learned on Plannix `apps/web` (about 5,000 tests, 900 spec files): 808 rows below 10 at the full rescore, about 330 fixed in one parallel round. Repo values (ports, config, contexts) come from the repo's CLAUDE.md and `leo-working-with-plannix`; the rubric and decided rules live in `leo-qa-test-architecture-rules` (`references/layers-and-e2e.md`, "Mistakes that lower a spec's score"). Read that section before scoring or fixing.

## Agent budget: implement myself is the standard

Work alone by default. Spawn subagents only when it cuts the wall-clock time by MORE TIMES than the number of agents (4 agents must save more than 4x; 12 scorers must save more than 12x). Always ask first with AskUserQuestion (agent-budget rule), with that bar stated in the option. Measured here:
- Read-only scoring of ~700 specs: yes. One person reading that many files takes hours; 8 to 12 scorers of at most 35 specs each finished in 3 to 5 minutes. Far above the bar.
- Fixing rows in parallel worktrees: borderline. 4 fixers closed about 330 rows in about 55 minutes; serial work closed 5 to 35 rows per batch (a batch is one edit pass plus one dev-server run, 3 to 10 minutes). That is roughly 3 to 4x for 4 agents plus the setup and merge cost (about 15 minutes), so it did NOT clearly beat the bar. Prefer serial batches of systemic fixes first; use parallel fixers only when thousands of unrelated one-off rows remain and the user accepts the cost.

## Priority order for core and extra: lift the max before the score

On non-cosmetic specs (core and extra) the audit keeps two columns: the score now and the max reachable. Raise the max to 10 on every row first; only then push scores up. A row whose max is below 10 is blocked, and fixing around it wastes runs.

1. **Clear the blocks, in this order, for every row whose max is below 10:**
   - **Wrong layer: move it now.** Phone-only checks, geometry, skeletons, motion and timing go to the matching `cosmetic/` spec (existing file first: `contexts.json` lists cosmetic specs by name, a new file needs a context entry). A pure rule (a sum, a coupling, a per-100 total) goes to a unit or component test.
   - **Ceiling:** look for a test-side way out before a product change (for example `getByRole("button", { name, expanded: false })` told a menu trigger from card buttons and removed a `.first()`); if none, make the invisible product change (accessible name, role, exported constant) and record it in the Product Decisions artifact.
   - **Request spy, absence behind a fixed wait, perf count:** find or add the visible signal; if the claim has none, it belongs outside the UI suite.
2. **Recompute max for every row, not only the sub-10 ones.** A row at 10 must have max 10; never leave a max below the score (stale maxima from an earlier scoring made scores look higher than the max).
3. **Then raise scores,** the fixable rows (FIX, SPLIT, gate, literal) in batches by cause.
4. Report both numbers: rows at 10, and rows whose max is still below 10 with the reason. Republish the audit after every rescore or max change.

## Planning the fixes after a rescore (decided 15 Dec 2026, apply as is)

1. **Rescore first** with independent read-only scorers (at most 35 specs each). Each writes durable JSON, never into the scratchpad (Orca restarts wipe it): save under `<repo>/.claude/worktrees/.logs/rescore/`. Every row below 10 gets a class: FIX, CEILING, PRODUCT, MOVE or SPLIT; PRODUCT rows carry `need`, MOVE rows carry `target`.
2. **PRODUCT rows:** group them by the product change, then put each group as a decision box in the Product Decisions artifact (Italian, a recommended option, a "no change" option, no new Italian copy assumed). I vote there; implement only the votes.
3. **MOVE rows:** pure-logic rows go to unit tests, keeping one e2e flow. Component-test candidates need a vote (the repo forbids new jsdom render tests). Tests at the ceiling that stay in e2e are filed under the audit's "Other / To component" category.
4. **Edit passes are edit-only:** no test runs of any kind (no Playwright, dev server, vitest, Storybook) until I consent again; only `pnpm run check` and oxlint. Edit only what can be shown from code to pass; otherwise skip and log it. One commit per spec, labelled `UNVERIFIED`; keep a spec-by-spec progress file in `.logs/`.
5. **Agents:** up to the number I allow (last time 4), one worktree each under `.claude/worktrees`, one dev server per worktree, 4 Playwright workers machine-wide. Expect low yield from edit-only passes on CEILING rows (about 12 of 28 provable without a run).
6. **Tests run only after my explicit consent,** stating mode, specs and workers. Revert reds that are proven yours.
7. **Publish** the scorecard to the audit artifact with a provisional column and clear caveats ("unverified"), and update the Linear issue (DEV-4019) with the `linear` CLI, in Italian. Every decision goes through AskUserQuestion.

## My preferences in this work (apply without asking again)

- **Raise the max before the score** (section above). Report both numbers, with a progress bar in every report.
- **Implement myself.** No subagents unless I say so; a scorer pass over unscored rows needs my explicit go-ahead.
- **Every decision through AskUserQuestion**, 2 to 4 options, recommended first, never prose. When a decision is about visible UI, first publish 2 or 3 proposals in the Product Decisions artifact (a `.pv` preview each, Italian text), let me vote there, then implement what I voted and rescore.
- **Product changes are fine when they help users and screen readers:** an accessible name, a role, a status line, a landmark, a visible outcome. I accept them over a test ceiling, but show the proposal first when text or look changes. New visible text is always Italian and goes through me.
- **Reuse the design system.** A pill, chip or badge is the library's `Tag` (`fe-common` data-display), never a hand-styled wrapper; a paragraph is `Typography`, not a raw `p` (Biome rejects it); a landmark is a `<section>` with a name, not `role="region"`.
- **Record everything:** each decision in the Product Decisions artifact (choice, reason, files, Italian text), each rescore in the audit artifact (republish the same URL; self-rated rows say "scorer pending"), each recurring mistake in the leo-qa `layers-and-e2e.md` list (pushed to main), a Linear issue in Italian in the "Test, CI and Dev-ex" project with the artifact links.
- **Git:** PRs draft, explicit-path `git add`, never the local-port config, one push at a time through the pre-push hook (3 to 5 minutes, touch no files meanwhile, arm one Monitor), and start the next independent action while something waits.
- **Ship by my word only:** the merge gate stops on a missing green run or a domain owner; I can override each, once, explicitly, and then the back-port to `dev` follows.

## Check before you run: the step that saves the test executions (decided 16 Dec 2026)

A run costs minutes (10 for 41 specs, 90 for all contexts) and one blind line costs a run to find. The 15 to 16 Dec pass wrote about 260 edit-only commits; the first full run found 119 reds in 62 specs, 83 of them guessed lines. Every red found by a run instead of by reading is a lost execution. So before any run, and before counting a row as 10:

1. **Sort every edit into proven, derived or guessed.**
   - *Proven:* the name, text, id or count is read from the page source, the glossary or the fixture the mock is built from (imported, not retyped).
   - *Derived:* computed from fixture values by the product's own function.
   - *Guessed:* anything else (a title, a heading, a dialog or cell name, a count, a landmark you assume exists). A guess is never added to lift a score. Delete it, or read the source until it is proven.
2. **Walk the trap list for each changed line.** `leo-test-architecture-rules/references/layers-and-e2e.md` → "Mistakes that lower a spec's score", including «A guessed assertion added to lift a row». The cheap checks, in order: a landmark or heading asserted by role (does the page have it? read the route file); a `toHaveTitle` (does the route set it, and is the landing awaited?); a label or name added in the product (unique on the page?); a click to a new page (does the destination fire requests the spec does not mock?); a literal count; an import left unused.
3. **Run the static gates:** `oxfmt`, `tsc --noEmit -p e2e/tsconfig.json`, `oxlint --deny-warnings`. They are free and catch unused imports and banned locators.
4. **Run the smallest set that can fail,** once, with `E2E_FAIL_ON_UNMOCKED=1`, 8 workers, no retries, in the background: the specs whose edits contain a guessed line or a new destination. Not the contexts.
5. **Read reds by cause, not by test.** One error line often explains dozens (79 `getByRole("main")`). Fix the cause across all files with a script that first checks each line's text, then rerun only those specs.
6. **A guess that fails once is removed,** not retuned. Add the trap and its fix to `layers-and-e2e.md` the same day, so the next pass checks it in step 2 and never runs it.
7. **Run all contexts only twice:** once early to get the truth, once at the end to confirm. Between them rerun only touched specs.

Results of applying it (Plannix, 15 to 16 Dec): 119 reds → 36 after removing guessed lines → 5 after adding the mocks the unmocked list named → 0 to 3 per spec set; each loop was one targeted run of 2 minutes instead of a 90-minute context pass.

## Mode: reclassify (param `mode=reclassify`, decided 16 Dec 2026)

Use when asked to rebuild the core, extra and other groups from scratch (the folders and contexts are no longer trusted). The default mode is still "raise scores". Input params: the repo's e2e root, the class rules (`leo-test-architecture-rules` → "Planning and scoring e2e: core, extra, other"), and `apply=artifact|plan|move` (artifact only, plus a move plan, or move the files).

1. **List every suite and test, never from an old table.** `pnpm exec playwright test --config=<ui config> --project=<chromium project> --list` gives each full title with its file and line; write it to `.logs/reclassify/list.json` with `{spec, title, line}`. Add the analytics and cosmetic configs if they are separate projects. Count suites (describe blocks) and tests per spec.
2. **Classify each test by rules first, in this order** (a script, `.logs/reclassify/classify.py`; every decision keeps its reason):
   1. *other/cosmetic:* the claim is layout, geometry, focus, skeleton, motion, colour; the title or body uses `boundingBox`, `scrollTop`, a computed style, a viewport-only claim.
   2. *other/analytics:* a tracking event contract (the analytics spec folder or `waitForRequest` on the provider).
   3. *other/to-unit or to-component:* a pure rule through the browser (a sum, a formatter, a per-100 total) or a single-component behaviour; list it, do not delete it.
   4. *other/harness:* the unmocked-request reporter tests.
   5. *core:* exactly one test per user goal: the happy path to a visible outcome. Pick it per goal (the goal = the spec's `User goal` header or its journey and file), prefer the test whose title is the goal's own outcome, tags `.t0` or `@critical` win.
   6. *extra:* everything else of a goal (variants, validation, errors, in-flight, routing around it).
3. **Read only the unclear ones.** A test that two rules claim, or a goal with no obvious core pick, goes to a read-only scorer or to me; ask before any agent (agent budget). Record the call and why.
4. **Keep scores, do not reset them.** Join the new classes to the audit rows by spec key and title; rows with no match are new and unscored (`†`).
5. **Build the rows and publish through the port** (`references/scorecard-artifact-port.md`): html file first, then the Claude artifact adapter when the model is Claude. The page follows the repo's DESIGN.md and opens on a Decisions tab (see the reference's "Page design and the decisions tab").
6. **Apply per `apply`:** `artifact` stops at 5. `plan` also writes `.logs/reclassify/moves.md` (spec, from-folder, to-folder, context). `move` moves spec files with `git mv`, updates `contexts.json` globs, and then runs the static gates (`tsc`, `oxlint`, `pnpm e2e:ctx --list`), and is followed by a targeted run only after the user's consent.
7. **Report:** counts per class and per reason, the ambiguous list, the mismatches (a core spec with more than one test, a core test below 10), and the diff size.

## Optimal process

1. **List.** `pnpm exec playwright test --config=<ui config> --project=ui-chromium --list > /tmp/list.txt` (about 30 s, no browser). It gives every full title; use it as the corpus, never title-matching against an old table.
2. **Score with read-only scorers, chunked.** At most 35 spec files per scorer, one output CSV each (`spec,test,score,criterion,fix,evidence`, only tests below 10; fix = FIX | SPLIT | MOVE | CEILING | PRODUCT). Brief: the rubric section, the decided rules, "read every file in full yourself, no sub-agents", "judge the current text". Merge and dedupe the CSVs. Rows ending in a URL anchor on a landing are accepted by the decided rule: drop them before counting.
3. **Group by cause before touching a file.** Count the evidence patterns. One mechanical edit often closes dozens of rows: exporting one `ROADMAP_ID` from the fixture closed 34 rows in one commit; routes matched by regex replaced by `callsEndpoint(url.href, endpoints.*)`; test ids replaced by a named region. Do these first, in the main session, with a script (Python replace), then `biome check --write` and `tsc --noEmit -p e2e/tsconfig.json`, then ONE run of a sample of the touched specs.
4. **Product decisions are mine to make, but only invisible ones.** An accessible name (`<section aria-label>` / `aria-labelledby`), a role, an exported constant, a glossary key for a label. Never new visible text without the user. Record each decision (choice, reason, files, Italian text if any) in the Product Decisions artifact. Check first that the name is unique on the page: «Chi sei» named two regions, so a role query was ambiguous and the test id stayed with a one-line reason.
5. **Fix the rest one spec file at a time, after "Check before you run".** Batch every row of a file into one edit. Read only the lines you need. Run that file on the dev server (see the repo's untracked local-port config, 2 workers, run in background, poll with `pgrep` loops, never a foreground `sleep`). Commit with explicit paths; push in batches (the pre-push hook runs the root typecheck, so a push takes 2 to 4 minutes).
6. **A red run is not yours until proven.** Rerun the failing tests alone; run the same file from the baseline (a second worktree at the base commit); only then revert. The dev server times out at 16 s under load with 2 workers: whole-file reds that pass alone are flakes.
7. **Merge and verify once.** `git merge` each worktree branch (disjoint folders merge cleanly), `tsc`, then run only the changed specs together (133 specs, 1,600+ tests took 40 minutes at 2 workers; never the whole suite). Push.
8. **Rescore only what changed.** Scorers over the touched specs only (about 35 per scorer). For the artifact: second pass for touched specs, first pass for the rest, 10 for tests no scorer flagged; say so in a note.
9. **Publish.** Update the audit artifact (read it, rebuild from its saved file, republish the same URL), the product-decisions artifact, and add each recurring mistake to the leo-qa skill (direct push to main; run its tests first).

## Parallel fixers (only if the budget bar is met)

- One git worktree per fixer under `<repo>/.claude/worktrees/<name>`, own branch, own dev-server port, a local config that overrides baseURL and the webServer port. `pnpm install --frozen-lockfile --prefer-offline` in each takes about 2.5 minutes (run the four together).
- Rows split by folder and balanced, at most about 100 rows per fixer. Brief: rows file, decided rules, economy (read only needed lines, one edit and one run per file), invisible product changes only and list them, commit per verified spec, no push, no report files (the Write tool is refused for sub-agents: put the report in the final reply).
- Shared helpers in `e2e/_shared` and `e2e/_fixtures` are the conflict risk: ask fixers to list every shared edit.

## Tried and dropped (too slow or unreliable)

- **Reconciling an old row table by test title.** Titles survive a fix, so the count was an upper bound and told nothing. Re-score instead.
- **One scorer for 150+ files.** It read 12 of 186 files in full and graded the rest from grep dumps, or it spawned its own sub-agents and returned nothing. Keep chunks at 35 files.
- **Fixing row by row, serially, with a run per row.** About 5 to 35 rows per turn against ~590 open rows: dozens of turns. Group by cause and by file instead.
- **Fixers given 185 rows each.** They ran out of context after 55 to 150 rows and left a long tail. Cap at about 100 and tell them to be economical.
- **Full-suite or full-context runs to verify.** Hours. Run the changed specs only, or one file per fix.
- **Running parallel dev servers on one port.** The config hardcodes 3000: each worktree needs its own port override.
- **Regex mass replace of imports.** It produced doubled commas and local constants that shadowed the new import. Use a script that checks the existing import and removes a local `const X = X`, then `tsc` and `biome`.
- **Naming a region with a name the page already uses.** A role query then matches two elements; rename the inner one or keep a documented test id.
- **A role-based locator for a decorative image or an `aria-hidden` figure.** There is no role: a documented `biome-ignore` on one helper is the honest ceiling.
- **Foreground waits** (`sleep 60; ...`) are blocked by a hook; `find` over a wide directory hangs; `pkill` is denied. Use `pgrep` loops, known paths and PIDs.
- **Asking the user in prose.** Every decision goes through AskUserQuestion (2 to 4 options, recommended first).

## The late phase: from high scores to the last rows at max 9

What worked:
- **Rows stuck at 9 are product questions, not test questions.** List each with its blocker, then ask me per row. The recurring answers: a visible result instead of a request spy (a status line, a named landmark, a disabled button), a unit test for a pure rule, a title or accessible name that states the outcome.
- **Self-check before the run:** read the accessible name the browser computes (an `aria-label` on a checkbox input overrides its label; an avatar passes its `description` as the image alt).
- **Date and time in a spec come from the product's own formatter** (`romeDayAtTime`, `DateFormat`), never a hand-built string or a timezone guess.
- **Find the component the page really renders** before editing: `PageLoadErrorState` and `PageLoadErrorAlert` look alike and the spec reached the alert. Grep the visible string and check which file the failing screenshot shows.
- **One run per changed spec on the dev server**, copy the local-port config in, remove it after, check the port is free.

What did not work:
- **Changing shared renderer markup** (`packages/roadmap-renderer`: an `h3`, a `data-testid`) to help a spec. The delivered-reports guard (`delivered-reports.jsdom.test.tsx`) runs in Pre-promotion, not in PR Checks, so the PR looked green and staging went red after the merge. Before touching a shared package or any file a delivered report renders, run `pnpm --filter web test:jsdom delivered-reports` locally. Prefer a test-side lookup; if a product change is needed, put it behind a copy edition.
- **Merging without a green PR Checks run on the head.** Draft PRs get no checks in Plannix: start `gh workflow run pr-checks.yml --ref <branch>` before asking to ship.
- **Unit tests that were already red** (`query-cache-buster` on `live-event-refresh.ts`) found late: run the package's unit folder once at the start and note the baseline.
- **A first wrapper pill** instead of `Tag`, and `className` on `Typography`: both cost a round trip.
- **Editing files while the pre-push hook runs.**

## Running the whole corpus after an edit-only pass (15 to 16 Dec 2026, Plannix)

What the first full run showed, and what to do next time:
- **Run every context once, early.** `pnpm e2e:ctx --list` gives the contexts (24). A background script runs them one at a time with `set -a; . apps/web/.env.test; set +a`, `E2E_WORKERS=8`, `--build` on the first only, one log per context plus a `summary.txt`; about 90 minutes. Count failures from the `✘` lines of the logs (`grep -h ✘`, then `sort -u`); read causes from the numbered failure blocks (error line, `Locator:`, the `> NNN |` code frame).
- **Group reds by the first error line before touching anything.** 119 reds in 62 specs reduced to one cause: 79 were a blind `getByRole("main")` line. Parse the code-frame line numbers, check each line's text equals the guessed line, delete only those (verify, never trust the number), then `oxfmt`, `tsc`, `oxlint --deny-warnings`.
- **Rerun only the touched specs** (`E2E_DEV_SERVER=1 pnpm -C apps/web exec playwright test --config=playwright.ui.config.ts --project=ui-chromium --retries=0 --workers=8 <spec paths>`, with `E2E_FAIL_ON_UNMOCKED=1` to match the contexts). 41 specs, 785 tests ran in 10 minutes. Then rerun all contexts once more for the true remaining list (119 became 36).
- **Revert a guess the first time it fails.** Four guesses (a dialog named after the bank, a «Connessioni» heading, three titles, a heading level) were wrong; the rows they sat in already had a real claim.
- **A single run does not prove a flake.** A row that failed in one run passed in the next and a different row of the same spec failed (cold dev server, 8 workers). Leave it, report it, quarantine only if it repeats.
- **Update the Provisional column from the run:** remove a spec from `FIXED` when its guessed assertion failed; a spec that ran green after an edit may stay at +1.

## Traps from the 16 Dec 2026 verification run (Plannix, DEV-4019) and how to avoid them

Full run of 24 contexts: 5,125 passed, 34 failed; after fixes only 7 remained, then 0 to 1. What cost time:
1. **Edit-only passes ship guesses.** All 34 reds were in specs edited without a run. Avoid: after any edit-only pass, run the touched specs (one targeted run) before the full run; never count a row as 10 until it passed. The rest of the rule is in "Check before you run".
2. **Reverting a failed guess lowers the score.** Restoring the staging assertion means the row's score goes back to its earlier value: keep a RESTORED list in the scorecard build and cap those rows, so the page is true.
3. **Product bugs hide behind test failures.** Read each red's cause before fixing the test (the Back-after-value-step bug was real). A product fix needs a rebuild before the rerun (built-Start serves the old build); budget one build (~3 min) per verification round.
4. **Runner scripts lie.** The per-context loop printed `exit=0` for every context (wrong `$?`). Read results from the logs (`grep -h ✘`, the final `N passed / N failed` line), never from the script's own status.
5. **A rerun of the failures is not a new baseline.** Rerun only the failed specs (10 minutes for 25 files) and one verification run of the files fixed since (7 minutes); a second full run is not needed.
6. **Do not un-fixme on faith,** and never decide a dependency "ships" (DEV-4128): check staging.
7. **Rebase hygiene:** after rebasing a branch that moved specs, grep moved files for what staging changed in the originals; run tsc, the contexts check and oxfmt; push needs a fresh force-with-lease OK. The pre-push related tests can fail once with `ECONNREFUSED :3000` (a test that wants a server); read which test, retry once.
8. **Scorecard build:** key rows by index, filter rows after the loop, force NEWCORE rows to 10, keep decision cards true after a run (edit D1-style cards from "no run yet" to the result), publish with `shared_live` and the artifact title.
9. **Merge a test-only PR:** PR Checks run only on a ready PR; read the run on the exact head, merge with `--match-head-commit`, back-port to `dev`. Staging pushes for test-only commits may start no CI run; say so instead of waiting.

## Hygiene

- A Bash call that a hook blocks runs none of its commands: when a chained setup is blocked, nothing of it happened (the rerun started on the old spec list). Re-run the setup, then the run, and check the log's first lines.
- Deleting a result folder under a worktree in the foreground is blocked: `(rm -rf <dir> >/dev/null 2>&1 &)`, then `test -d <dir>`.
- Stopping a background run: find the script's PID tree with `ps -o pid,ppid`, kill those PIDs, then `lsof -ti:3000` for the leftover `next-server` and kill that PID. No `pkill`.
- Removing a guessed assertion leaves its import unused and the pre-commit hook rejects the commit: remove the import in the same edit.

## Hygiene, older notes

Delete the untracked local-port config before any `git add` (never commit it), kill servers you started by PID, never use bare `git stash`, create worktrees only under `.claude/worktrees`, and remove them when the work is merged.


## Provisional column: never empty (decided 15 Dec 2026, apply as is)

- Every row of the audit table shows a value in "After fixes (provisional)". A row with a score: the score, +1 (capped at 10) and `*` when its spec was edited with source evidence. A row never scored: its max with `†` and a tooltip "not scored yet", never a dash. Means skip the `†` rows.
- When specs are edited, add their keys to the page's `FIXED` set in the same publish. Specs that only got a guessed assertion stay out of it.
- After publishing, open the artifact and check the Not scored rows show `†`, not `–`.

## Product Decisions artifact: format (decided 15 Dec 2026)

Follow the `leo-decision-artifact` skill: the layout mimics the decisions tab of the PRD Regala Roadmap artifact. Keep the sheet's schema (`decisions/<id>` with `choice`, `note`, `at`), read the votes with `db_list` before implementing, and implement only what was voted.
