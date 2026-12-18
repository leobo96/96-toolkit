---
name: resume-e2e-audit
description: Use when starting or resuming the E2E spec audit project: rebuild state from the artifact votes, logs and branch, apply the votes, then rescore.
allowed-tools: ''
user-invocable: false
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

1. **Artifact** (`E2E Spec Audit`, Decisions tab): `db_list` collection `answers`. Each doc is `D<n>` with `choice`, `note`, `at`. The note beats the label. Open decisions are cards in `DEC` with no answer. Read `DEC` from the page source, never from memory.
2. **Branch and PR:** worktree `<repo>/.claude/worktrees/extra-seams`, branch `leo/dev-4019-extra-seams`, draft PR #7357. Read `git log` and `git status` there.
3. **Logs:** `<repo>/.claude/worktrees/.logs/` (`edit-progress.txt`, `d1run/`, `rescore/`, `scorecard/`, `reclassify/`). Never the scratchpad.
4. **Tracker:** DEV-4019, in Italian, "Test, CI and Dev-ex" project.

## Apply the votes

Map each answered card to an action; do the edit-only ones now (specs, deletes, helper extraction, product fixes already decided). A vote that needs wording or a visible look is a product decision — when the owner says "you draft, I approve", put the draft in the Product Decisions artifact for approval before implementing. A vote that says "move to unit/component test" means write the test, then delete the e2e. A vote of "keep fixme" changes nothing but the scorecard note.

**Cap rule (enforced):** a test may keep a max below 10 only if it sits in the `other` group of the scorecard (`other/to-unit`, `other/kept-in-e2e`, `other/harness`). A capped test left in core or extra is a defect: move it to `other` (with its reason in the group-reason column), or raise it to 10.

Static gates only (`pnpm run check`, oxlint). One commit per change set, explicit-path `git add`, PR stays draft.

## Rescore

Full rescore after the votes are applied (all three grades of the standard classification below): independent read-only scorers (at most 35 specs each; for a full three-axis reaudit use shards of about 150 tests made of whole spec files, at most 5 scorers per batch), durable JSON under `.logs/rescore/`, then republish the same artifact URL with the new score, max and provisional columns. Spawning scorers needs the agent-budget question first.

**Traps:** the row list goes stale — `.logs/reclassify/classify.json` is not regenerated when specs change, so new tests have no row and renamed tests keep their old title. Before every rescore, list the tests Playwright sees now: `pnpm exec playwright test --list > /tmp/pw-list.out` (a listing, no consent needed). Save unique `(file, line, title)` triples to `.logs/rescore2/listed.json`. `build.py` reconciles: a listed test with no row gets one, a row whose title is no longer listed is reused or dropped. Pair scorer rows to list rows by exact spec path, never by basename. After the build, `still unmatched` must read 0 and rows per spec must equal listed tests per spec.

**Overrides outlive the text:** old `FIXED`, `EDITED` and rescore-override maps raise a row to 10 by title. For a spec touched since the last rescore the fresh score wins (`build.py` skips those overrides through `TOUCHED`, `.logs/rescore2/touched.json`).

## Standard classification: three grades per test (owner rule, 18 Dec 2026)

Every test carries three independent grades, each `high`, `medium` or `low`, with a one-line reason:

- **ux:** does it protect the quality of the experience (feedback, errors, recovery, no dead ends, readable layout, perceived speed, accessibility)?
- **goal:** does it protect something the person is really trying to do? This is the grade the old single "value" was, and it still decides core or extra.
- **biz:** does it protect revenue, conversion, retention, legal or consent duties, the integrity of money figures, or the tracking the business relies on?

`@critical` and `.t0` tests are `goal` high automatically. Judge from what the test asserts, not its title. Expect about a quarter to a third high per axis. The scorecard artifact shows the three grades as columns and filters (`DATA` rows end with `ux`, `goal`, `biz`, `why`). Details and the scorer brief are in `references/grouping-rules.md`. A combined placement rule over the three axes is a decision for the owner; until it is made, placement follows `goal` only.

## Lessons from the DEV-4019 rounds (17 Dec)

- **Deleting low-value tests:** a delete needs a named covering behavioural e2e or plain unit test (a story, a glossary-key test or a retired `*.ct.test.tsx` is no cover). Check cover cycles (two tests naming each other: keep one) and deletes whose cover is also deleted. Reviewers skim: demand a per-row evidence line for KEEP rows too, spot-check DELETEs, never touch `@critical` or `.t0`. Respect the agent limit the user sets (2 at once on 17 Dec). Coders narrow parametrized loops, so diff titles against a list taken before their edits.
- **After deleting:** drop emptied files from `contexts.json` (filter brace-glob names whose file is gone), run `node scripts/gen-e2e-context-tasks.mjs` (needs a working `oxfmt`: `pnpm install --frozen-lockfile` first), then the strict contexts check and `pnpm check` (it catches variables a delete orphaned). Another session may push to the same PR: fetch before you start.
- **Unit conversion:** write the unit test first, confirm each new assertion fails when the behaviour is broken, then delete the e2e. About a quarter of the candidates had a unit seam; the rest have none and stay in e2e.
- **High-value move:** re-rate "high" from scratch before moving (759 rated high, 301 confirmed); downgraded ones stay in extra. Forbid `git checkout`, `git stash` and `git add` in coder briefs (a `git checkout -- apps/web/e2e/ui` wiped other coders' edits) and verify with the title multiset diff.

## Grouping

Placement follows `references/grouping-rules.md`. Owner rule (18 Dec 2026, final): core = every high-value test, edge cases included; extra = medium and low. (Earlier that day the owner tried "high and not edge", then reverted it.) `.t0` and `@critical` stay in place. Placement uses the `goal` grade only; the edge flag is a badge.

## Lessons from the 18 Dec rounds

- **Critical is high.** A test in a `.t0` file or tagged `@critical` is scored high automatically (owner rule, 18 Dec); it stays in core.
- **Loop-generated tests share one source node.** A `for` loop that makes several tests (per plan, per viewport) cannot be split by title, so the node goes with its majority grade; split the loop by hand if one variant must move.
- **Edge flag does not decide placement.** It is a keyword guess shown as a badge only; value alone decides.
- **Reaudit reuses grades.** Rescore only the ungraded or doubtful tests, by hand when the owner says no agents. One subagent is allowed for a staging diagnosis; it proposes 2 fix options and writes no code before the owner picks.
- **Staging reds:** baseline the pre-regroup commit before blaming the regroup. Run 8 workers first, then re-run reds at 2 workers one file at a time, suspects twice at 1 worker (one pass = flake). Fixes for tests that exist only in the regroup layout go on the regroup PR.
- **Regroup tool:** keep it in `.logs/tools/` until the PR is accepted (`/tmp` cleanups deleted it twice). Use fresh output folder names (a stale `/tmp/u3` file broke a run). oxlint offsets are UTF-8 bytes: convert to character offsets. Match unused declarations by position, not name. Dedupe overlapping edits. Refuse merging a same-name decl against an imported local. Prefer a value import over `type X`. Verify the title multiset from `playwright test --list` before and after (lost 0, gained 0), `check-e2e-contexts --strict`, oxlint `--deny-warnings`, `TURBO_FORCE=true pnpm check`.
- **Three-axis reaudit lessons (18 Dec):** scorers given 800 tests graded by title keywords and admitted it, so all 5 were rejected. Use shards of about 150 tests by whole spec file, and make each row carry `ev`, an exact 15-90 character quote from the test body. A validator (`validate.py`) checks length, the three grade words, that `ev` occurs in the spec, critical rows are goal=high, and that a generic `why` is not repeated (count repeats across distinct `(file, line)`: loop variants share one source line). Tell scorers to read each spec in full, grade each row from its own body and not to bulk-adjust grades by row index; a scorer that read only the head of each test is redone. Loop-generated rows share one body, so grade them by loop parameter. Batches of 5 scorers cost about 800k tokens each; validate, then continue.
- **Progress bar** for any multi-step job: 20 cells and `n of N (percent)` at start and after each unit.

## Consent gates

Any Playwright or dev-server run needs explicit consent naming mode, specs and workers. Any agent dispatch needs the budget answer. Both go through ask-user.

## Running contexts: progress bar

When running more than one context (a "run all contexts" request), show a 20-cell progress bar at the start and again after every context completes, never only at the end. Each bar carries `n of N contexts done (percent)`, the running context, and the pass and fail counts so far (from the context's output file). Read the counts from the logs, not from memory. Stop the run and report if a context shows repeated load timeouts (the network is slow, not the specs).

## Report

Result first: votes applied (n of 27), decisions still open, rows at 10 versus rows with max below 10 (list any such row still in core or extra: a cap-rule violation), what is unverified.
