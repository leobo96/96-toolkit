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

## Consent gates

Any Playwright or dev-server run needs explicit consent naming mode, specs and workers. Any agent dispatch needs the budget answer. Both go through ask-user.

## Report

Result first: votes applied (n of 27), decisions still open, rows at 10 versus rows with max below 10 (list any such row still in core or extra: a cap-rule violation), what is unverified.
