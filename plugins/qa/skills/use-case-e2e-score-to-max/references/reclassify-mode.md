# Mode: reclassify

## Mode: reclassify (param `mode=reclassify`, decided 16 Dec 2026)

Use when asked to rebuild the core, extra and other groups from scratch (the folders and contexts are no longer trusted). The default mode is still "raise scores". Input params: the repo's e2e root, the class rules (`test-architecture-rules` → "Planning and scoring e2e: core, extra, other"), and `apply=artifact|plan|move` (artifact only, plus a move plan, or move the files).

1. **List every suite and test, never from an old table.** `pnpm exec playwright test --config=<ui config> --project=<chromium project> --list` gives each full title with its file and line; write it to `.logs/reclassify/list.json` with `{spec, title, line}`. Add the analytics and cosmetic configs if they are separate projects. Count suites (describe blocks) and tests per spec.
2. **Classify each test by rules first, in this order** (a script, `.logs/reclassify/classify.py`; every decision keeps its reason):
   1. *other/cosmetic:* the claim is layout, geometry, focus, skeleton, motion, colour; the title or body uses `boundingBox`, `scrollTop`, a computed style, a viewport-only claim.
   2. *other/analytics:* a tracking event contract (the analytics spec folder or `waitForRequest` on the provider).
   3. *other/to-unit or to-component:* a pure rule through the browser (a sum, a formatter, a per-100 total) or a single-component behaviour; list it, do not delete it.
   4. *other/harness:* the unmocked-request reporter tests.
   5. *core:* exactly one test per user goal: the happy path to a visible outcome. Pick it per goal (the goal = the spec's `User goal` header or its journey and file), prefer the test whose title is the goal's own outcome, tags `.t0` or `@critical` win.
   6. *extra:* everything else of a goal (variants, validation, errors, in-flight, routing-doing around it).
3. **Read only the unclear ones.** A test that two rules claim, or a goal with no obvious core pick, goes to a read-only scorer or to me; ask before any agent (agent budget). Record the call and why.
4. **Keep scores, do not reset them.** Join the new classes to the audit rows by spec key and title; rows with no match are new and unscored (`†`).
5. **Build the rows and publish through the port** (`references/scorecard-artifact-port.md`): html file first, then the Claude artifact adapter when the model is Claude. The page follows the repo's DESIGN.md and opens on a Decisions tab (see the reference's "Page design and the decisions tab").
6. **Apply per `apply`:** `artifact` stops at 5. plan also writes `.logs/reclassify/moves.md` (spec, from-folder, to-folder, context). `move` moves spec files with `git mv`, updates `contexts.json` globs, and then runs the static gates (`tsc`, `oxlint`, `pnpm e2e:ctx --list`), and is followed by a targeted run only after the user's consent.
7. **Report:** counts per class and per reason, the ambiguous list, the mismatches (a core spec with more than one test, a core test below 10), and the diff size.
