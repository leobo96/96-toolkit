---
name: resume-e2e-audit
description: Use when starting or resuming the E2E spec audit project (Plannix DEV-4019, the core/extra/other regroup and its scorecard artifact): rebuild state from the artifact votes, logs and branch, apply the votes, then rescore.
capabilities:
  inputs:
    - name: artifact
      type: string
      description: Audit artifact link or slug
  outputs:
    - name: state
      type: string
      description: Votes applied, open decisions, rescore status
  preconditions:
    - Plannix checkout with the audit worktree
  effects:
    - asks_user: true
      writes_outside: false
  eval:
    pass_criteria:
      - Reads votes from the artifact database before acting
      - Asks consent before any test run
    timeout: 300
---

# Resume the E2E audit

The scoring rules and process live in `e2e-score-to-max` (qa). This skill only starts or resumes the project: it finds the state and says what is next.

## State to rebuild (in this order)

1. **Artifact** (`E2E Spec Audit`, the Decisions tab): `db_list` collection `answers`. Each doc is `D<n>` with `choice`, `note`, `at`. The note beats the label (a note can change the choice). Open decisions are cards in `DEC` with no answer. Read `DEC` from the page source, never from memory.
2. **Branch and PR:** worktree `<repo>/.claude/worktrees/extra-seams`, branch `leo/dev-4019-extra-seams`, draft PR #7357. Read `git log` and `git status` there.
3. **Logs:** `<repo>/.claude/worktrees/.logs/` (`edit-progress.txt`, `d1run/` per-context run logs, `rescore/`, `scorecard/`, `reclassify/`). Never the scratchpad.
4. **Tracker:** DEV-4019, in Italian, "Test, CI and Dev-ex" project.

## Apply the votes

- Map each answered card to an action; do the edit-only ones now (specs, deletes, helper extraction, product fixes already decided).
- A vote that needs wording or a visible look (copy, a label) is a product decision: the owner's note decides who drafts. When the owner says "you draft, I approve", put the draft in the Product Decisions artifact for approval before implementing.
- A vote that says "move to unit/component test" means write the test, then delete the e2e.
- A vote of "keep fixme" changes nothing but the scorecard note.
- **Cap rule (enforced):** a test may keep a max below 10 only if it sits in the `other` group of the scorecard (`other/to-unit`, `other/kept-in-e2e`, `other/harness`). A capped test left in core or extra is a defect: move it to `other` (with its reason in the group-reason column), or raise it to 10. Never accept a cap and leave the row in core or extra. When no component-test setup exists for a "move to unit/component" claim, move the row to `other/to-unit` instead of writing a new test setup, unless the owner asks for the setup. The rescore checks this: every row in core or extra has max 10, except quarantined `fixme` rows waiting on a named ticket.
- Static gates only (`pnpm run check`, oxlint). One commit per change set, explicit-path `git add`, PR stays draft.

## Rescore

Full rescore after the votes are applied: independent read-only scorers (at most 35 specs each), durable JSON under `.logs/rescore/`, then republish the same artifact URL with the new score, max and provisional columns. Spawning scorers needs the agent-budget question first.

**Traps (found at the 17 Dec rescore):**
- **The row list goes stale.** `.logs/reclassify/classify.json` is the scorecard's row list and is not regenerated when specs change: new tests have no row and renamed tests keep their old title, so an unjoined scorer row silently counts as 10 and an unflagged new test is missing (17 Dec: 44 scored rows unjoined, 47 tests unlisted). Before every rescore, list the tests Playwright sees now. This is a listing, not a run, so it needs no consent: from `apps/web` in the audit worktree, `pnpm exec playwright test --config=playwright.ui.config.ts --list > /tmp/pw-list.out` (about a minute, no server). Each line is `[project] › file:line:col › describe › test`; keep the `ui-chromium` lines (`mobile-safari` repeats them). Save the unique `(file, line, title)` triples to `.logs/rescore2/listed.json`. `build.py` reconciles against it: a listed test with no row gets one, a row whose title is no longer listed is reused for a new test or dropped, a row whose spec is gone is dropped. Pair scorer rows to list rows by the exact spec path, never by basename (`open-the-checkup-as-a-customer` exists in core and in extra). After the build, `still unmatched` must read 0 and the rows per spec must equal the listed tests per spec; report any spec that differs (loop-generated titles explain most).
- **Row counts must be verified, not assumed.** After the build, compare rows per spec file with the listed tests per spec and print every spec that differs; a total that is close is not a pass (17 Dec: 5,120 rows against 5,092 listed hid 28 extra rows). Causes seen: a leftover scorer row added as a clone next to an old row of the same title (duplicate), a placeholder row (`line` 1) beside its real row, a row title that still carries the old describe prefix, and loop-generated tests (`for` over params: Playwright lists one test per param, the scorer wrote one row per template). The build drops a duplicate (same spec and title beyond the listed count, keeping the lowest score) and a line-1 row that has a real twin, and renames a paired row to the listed title. A scorer row stands for every listed test it names: a title with `${...}` becomes a pattern and gets one row per matching listed title, and a title shared by several describes (desktop and phone, one per param) gets one row per describe, each with the same score. `build.py` does this before joining (the `full` field carries the listed title). The pass condition is exact: rows per spec equal listed tests per spec for every spec (17 Dec: 5,092 rows, 0 specs differ). A spec that still differs is a defect to fix or to name in the report; a stale row (a test removed from the spec, like the wireframe «no fill» test removed in #7360) is dropped, never kept as a scored row.
- **Overrides outlive the text.** Old `FIXED`, `EDITED` and rescore-override maps raise a row to 10 by title. For a spec touched since the last rescore the fresh score wins; `build.py` skips those overrides through `TOUCHED` (`.logs/rescore2/touched.json`).
- **A hand-counted scorer is a guess.** Ask each scorer for its test count and the files and helpers it did not open; list them under "unverified".
- **A "new" placeholder row is scored 10 by hand.** Give it its real score once a scorer has read it.

## Grouping

Which group a test belongs in follows `references/grouping-rules.md` (core = the goal's happy path, extra = an edge case that needs the whole system, other = the claim does not need e2e). Read it before any regroup or grouping audit.

### Grouping audit (17 Dec procedure and traps)

A read-only audit proposes a group for every row from its claim, using `references/grouping-rules.md`.
- **Chunks:** at most 35 specs per reader, split by journey, one `today-N.json` (file, line, title, group, score) and one `chunk-N.txt` per reader; four readers at once after the agent-budget question. A reader writes `out-N.tsv` (only rows whose group changes: file, title, today, proposed, evidence), `out-N.goals.tsv` and `out-N.count`, and the count must equal the rows in `today-N.json`.
- **Read every spec.** Say it in the brief: "open and read every spec in full; titles alone are not a reading; list a spec you did not read." A reader that skims returns a plausible diff (chunk 7 judged 25 of 35 specs from titles); check the reply for "skimmed" and redo that chunk.
- **A goal spans files.** The core file and the extra file of one goal (`x.spec.ts` in `core/` and `extra/`) are one goal; a per-file reader cannot see the sibling, so a promotion in one and a kept core in the other gives two core tests, and a demotion leaves none (17 Dec: no-core goals went from 149 to 245, multi-core from 4 to 16). Do not accept core changes from per-file readers. Run a separate core pass per goal, reading both files, after the other moves.
- **A gap is reported, never filled.** Tell readers not to promote an edge case to core for a goal that has no happy path; the owner decides goal by goal.
- **`@critical` rows** are flagged and never moved without the owner's OK.
- **Merge checks:** every change matches a today row by file and title and its today group; no duplicate; counts match. Put the diff on the scorecard as a Regroup tab (type, today, proposed, evidence) for review before applying.
- **Apply only moves that involve `other` and `extra`.** Core changes wait for the core pass. A row moved from `other` into core or extra with a max below 10 is raised to 10 (it now has an on-screen claim), otherwise the cap rule is broken.

### Core pass (per goal, after the other moves)

Runs after the grouping audit's other-only moves are applied. It settles one core test per goal and proposes the file split.
- **Chunk by goal, not by spec.** A goal is the core file and the extra files of the same name in one journey. Build `goals-N.json` (journey, goal, files, rows) with all files of a goal in one chunk, at most 35 files per chunk (17 Dec: 548 goals, 839 files, 25 chunks). Keep the reader brief in one `prompt.txt` with `@N@` and dispatch short prompts that point at it, so every reader gets the same text.
- **Reader output:** `cp-N.tests.tsv` (rows whose group or target file changes: file, title, today, proposed, target file, reason, critical), `cp-N.goals.tsv` (journey, goal, status ok/promote/demote/gap/multi-fixed, core title, core target, extra target, note), `cp-N.count` equal to the core/extra rows of the chunk.
- **One core per goal, at most.** Keep a good core, demote extras that compete, promote one clearly happy-path extra row, or report a gap. Readers' promotions are proposals: show them in the Regroup tab and list the weak calls (a promoted row that reads like a variant, a mocked-error path). No `@critical` row moves without the owner's OK.
- **Merge checks:** counts match, every change matches a row and its today group, no duplicate; compute the after-state per goal and require core>1 = 0. The goal is one core per goal; goals with none stay gaps, each decided by the owner (write one, promote one, or accept edge-only).
- **`cosmetic/` is not a journey.** Goals whose specs live in `cosmetic/` have no journey home, so a reader can only guess one. List those files (17 Dec: 88) with a suggested journey and get approval before planning any file move.
- **Apply group changes only.** Core and extra changes go into the scorecard (no spec edits); gaps are marked in the group-reason column; file moves (renames, new `core/<goal>.spec.ts` files, loop splits for `for`-generated tests) are a separate reviewed step for a coder.

### File moves and gap specs (17 Dec procedure and traps)

After the owner approves the group changes, a coder step moves the tests and writes the missing core specs, in one worktree off the base branch and one draft PR.
- **Work orders per journey.** Build `work-<journey>.json` (src, title, target, group, sibling) from the approved changes; batch journeys to about 35-45 ops; four coders at once after the budget question; a short prompt pointing at one `coder-prompt.txt` with `@BATCH@`.
- **Coder rules:** move whole `test()` blocks with their describe, hooks and imports; keep the listed title identical; split loop-generated tests when only some params move; never move a test out of a `.t0` file (report it); delete a source file that ends up empty; no git add/commit/stash/checkout, no Playwright runs; `playwright --list` is allowed and required.
- **Parallel coders share one `contexts.json`: coders never edit it.** Each reports a CONTEXTS DELTA (REMOVED and ADDED files) and the lead applies it once. Parse the brace globs (`dir/{a,b}.spec.ts`), drop deleted names, add new names to a glob of the same directory (a `dir/*.spec.ts` glob needs nothing), then run `node scripts/gen-e2e-context-tasks.mjs` (it rewrites `apps/web/turbo.json`) and `node scripts/check-e2e-contexts.mjs --strict` until 0 problems. Strip `.spec.ts` with its real length (8): a one-off cut left every name a letter short and 119 specs unassigned. A deleted spec still listed in an `excluded` glob makes "globs matching nothing" fail: drop it there too.
- **Shared scratch names collide.** Two coders wrote the same `files.txt`, so one formatted the other's files. Tell each coder to prefix scratch files with its batch id and to lint only files it touched. `oxlint` and `oxfmt` ignore `.claude/worktrees`: lint with a temporary config without that ignore and delete it.
- **Verify the whole move, not each batch.** From the base list, compare the `playwright --list` title multiset before and after (strip project, file and line): it must be identical. Then `TURBO_FORCE=true pnpm check` (the `check:e2e` typecheck catches a dropped `import type`), and the contexts check.
- **Gap goals are counted from the files, after the move.** Goals with an extra spec and no core spec on disk (17 Dec: 134, not the audit's 143, which counted helper and cosmetic rows). A coder writes one new core happy-path spec per goal, never copies an extra test, never adds `@critical` or `.t0`, skips a goal that needs a helper edit, and reports confidence per goal. 17 Dec: 123 written, 11 skipped (7 already covered by an existing core, 2 no happy path, 1 edge-only, 1 helper edit). Say in the PR that the new specs were never run; some overlap an existing core.
- **Any e2e run needs consent**; a regroup PR is verified statically until the owner approves a run.

### Cleanup round after the gap specs (17 Dec procedure and traps)

New core specs and the earlier promotions need a second look. Every step is owner-approved first, done by coders in the same worktree and PR, and checked statically.
- **Weak promotions.** A promoted row that reads like a variant, a mocked-error path or a non-visual claim goes back to extra, and the core file gets one real happy path (move the test whole, keep its listed title, nest in the extra describe). A coder who moves a plain test from extra into core may rename its describe (drop "· edge cases"): the scorecard still matches by last title segment, but the title multiset check then differs by those renames; list them.
- **Non-visual cores.** A core test that asserts a URL, request count, file content, aria value or print call is not a core claim: move it to extra (the scorecard regroups it as `other/<kind>`) and write a visible-result core. Low confidence is normal there (export-my-data has no success message).
- **A goal audit after writing specs.** Four read-only readers over the new and touched goals (about 34 goals each, read every file in full) report per extra test: `dup` (repeats the core flow), `other:<kind>`, `wrongjourney:<j>`, plus `core-note` for a core that is not a plain happy path. Apply `other:*` in the scorecard only, wrong-journey as a coder move, and list `dup` as proposals.
- **Delete duplicates only after the owner says so**, because it removes tests. The coder reads each extra against the core and keeps any test that asserts something core does not (17 Dec: 45 of 58 deleted, 13 kept: key presses, absent-element checks, reduced-motion). A loop-generated title loses only the listed params.
- **A core that duplicates another core is deleted, not moved** (moving makes a duplicate extra). Write a new core only if the goal has its own distinct happy path; a goal that is only a guard (skeleton, focus, geometry) stays edge-only and is reported as a gap. 17 Dec: 10 deleted, 0 rewritten.
- **One core per goal.** When a goal has two core specs, keep the plain happy path and move the other to extra under the same name, merged into an existing extra file if one exists.
- **Resync after every step.** Apply the contexts delta from `git status` (D files out, new spec files in), regenerate `turbo.json`, run the strict contexts check, `TURBO_FORCE=true pnpm check` and the title diff, commit explicit paths, push, then rematch the scorecard rows against a fresh `--list` (full title first, last segment as fallback; unmatched rows are deleted tests; unmatched listed tests are new rows) and set a row's core/extra group from its folder.
- **The coder's own lint run may skip worktree paths** (oxlint and oxfmt ignore `.claude/worktrees`, and a plugin may fail to load from `apps/web`): the commit hook runs oxlint on the staged files, so read that output instead.

### Reaudit and suite consolidation (17 Dec procedure and traps)

- **Owner rule 17 Dec: every high-value test is in core** (see `references/grouping-rules.md`, "Value decides the group"). The scorecard moved the 759 high-value extras to core (core 1,245, extra 2,335); the spec files were not moved yet.

Test by test: layer (core, extra, other), value (high, medium, low) and a suite key. Core and extra are audited separately; the owner picks the suite size rule (17 Dec: core at most 12 tests, extra at most 30, per journey by page or feature key).
- **Readers: about 15 core chunks of 35 files and 19 extra chunks of 200 tests**, input and output as TSV under `.logs/reaudit/`. Check every output has the same row count as its input.
- **Spot-check before applying anything.** A second auditor re-reads about 20% of the verdicts, with the sibling file and helpers open. 17 Dec result: layer moves between core and extra were unreliable (14 of 18 core-to-extra demotions reversed, 107 of 107 sampled extra-to-core flags rejected), while rows kept in core were confirmed 24 of 24. Drop core/extra layer moves unless two passes agree; keep only `other` moves both passes confirm (204 of 302).
- **Readers finish too fast without helper reads**, and a script-keyed verdict (matching titles by substring) is not a reading. A reader must open the goal's core file before an extra-to-core flag.
- **Replace every placeholder in a brief** (`@N@`): an agent given the literal text does nothing.
- **Suite build:** group by normalized key per journey, merge neighbouring small keys up to the cap, split an oversized file by describe block (never by loop parameter), no slack above the cap. `other` rows stay in their files.
- **Apply step (coders, per journey, 4 at once):** move test blocks only; titles, assertions, tags and mocks stay identical; a core suite never merges two `.t0` files (leave them); a top-level `describe.configure` is copied to each describe; helper clashes get a numeric suffix. Verify with the title multiset diff, `check:e2e`, then the lead applies the `contexts.json` delta.
- **Traps found on apply:** (1) the `contexts.json` rebuild must keep entries outside `e2e/` (the internal-web glob) or those specs become unassigned; (2) a coder merged the excluded `answer-survey` spec into a live file, so it would start running in CI: restore the excluded file and read `excluded` before any merge; (3) one `oxfmt` run without a file list reformatted 365 unrelated files and rewrote `USE_CASES.md`; restore with `git checkout` and check `git status` outside `e2e/` before staging; (4) coders leave scratch files in `apps/web` and the root: delete them; (5) stage with `--pathspec-from-file`, one list for new files, one for modified, `git rm --cached` for deletions.
- **File-level directives leak when files merge.** A top-level `test.use({...})`, `test.beforeEach` or `test.describe.configure` in a source file applies to every test of the merged file. 17 Dec: `test.use({ javaScriptEnabled: false })` made 10 of 11 tests of one merged file fail on staging. Before applying, list source files with column-0 directives (`grep -E "^test\.(use|beforeEach|afterEach|describe\.configure)\("`), and scope each one inside the describe it came from. A full-context run at 8 workers also adds cold-load timeouts: re-run the failed tests alone, on the base commit and on the new head, before blaming the move.
- **Deleting low-value tests (17 Dec, 1,141 rated low).** Three review rounds were needed; the first confirmed 182, the last 307 of 927 more. Rules that held: (1) a delete needs a named covering *behavioural* e2e or plain unit test; a story, a glossary-key test or a `*.ct.test.tsx` (retired from CI) is no cover; (2) check cover cycles: when two tests name each other as cover, keep one; when a delete's cover is also deleted, drop that delete; (3) reviewers skim: demand a per-row evidence line for KEEP rows too, say "read the journey's core specs in full" and spot-check a few DELETEs; a first reviewer's "covered by core X" notes were often wrong (X did not exist); (4) skip `@critical` and `.t0` always; (5) run at most the number of agents the user allows at once (2 on 17 Dec); (6) coders deleting parametrized tests narrow the loop array, so the title diff must be against a list taken before their edits; (7) after deleting, drop the test files left empty from `contexts.json` (brace globs: filter names whose file no longer exists), regenerate tasks, run the strict contexts check, and fix variables a deletion orphaned (`check:e2e` caught a `gift` assignment).
- **Unit conversion:** write the unit test first, confirm each new assertion fails when the behaviour is broken, then delete the e2e. About a quarter of the 141 candidates had a unit seam; the rest have none and stay in e2e.
- **High-value move:** re-rate "high" from scratch before moving: 759 rated high, 301 confirmed. Only `@critical` and confirmed highs move to core; downgraded ones stay in extra. A coder's `git checkout -- apps/web/e2e/ui` in the shared worktree wiped other coders' edits: forbid `git checkout`, `git stash` and `git add` in every brief and verify with the title multiset afterwards.
- **Docs left stale:** `.docs/raw-sources/apps/web/e2e/ui/USE_CASES.md` lists file names and is not regenerated by this flow.

## Consent gates

Any Playwright or dev-server run needs explicit consent naming mode, specs and workers. Any agent dispatch needs the budget answer. Both go through ask-user.

## Report

Result first: votes applied (n of 27), decisions still open, rows at 10 versus rows with max below 10 (list any such row still in core or extra: a cap-rule violation), what is unverified.
