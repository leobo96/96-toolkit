# Check before you run

## Check before you run: the step that saves the test executions (decided 16 Dec 2026)

A run costs minutes (10 for 41 specs, 90 for all contexts) and one blind line costs a run to find. The 15 to 16 Dec pass wrote about 260 edit-only commits; the first full run found 119 reds in 62 specs, 83 of them guessed lines. Every red found by a run instead of by reading is a lost execution. So before any run, and before counting a row as 10:

1. **Sort every edit into proven, derived or guessed.**
   - *Proven:* the name, text, id or count is read from the page source, the glossary or the fixture the mock is built from (imported, not retyped).
   - *Derived:* computed from fixture values by the product's own function.
   - *Guessed:* anything else (a title, a heading, a dialog or cell name, a count, a landmark you assume exists). A guess is never added to lift a score. Delete it, or read the source until it is proven.
2. **Walk the trap list for each changed line.** the layers-and-e2e reference of the `test-architecture-rules` skill, section "Mistakes that lower a spec's score", including «A guessed assertion added to lift a row». The cheap checks, in order: a landmark or heading asserted by role (does the page have it? read the route file); a `toHaveTitle` (does the route set it, and is the landing awaited?); a label or name added in the product (unique on the page?); a click to a new page (does the destination fire requests the spec does not mock?); a literal count; an import left unused.
3. **Run the static gates:** `oxfmt`, `tsc --noEmit -p e2e/tsconfig.json`, `oxlint --deny-warnings`. They are free and catch unused imports and banned locators.
4. **Run the smallest set that can fail,** once, with `E2E_FAIL_ON_UNMOCKED=1`, 8 workers, no retries, in the background: the specs whose edits contain a guessed line or a new destination. Not the contexts.
5. **Read reds by cause, not by test.** One error line often explains dozens (79 `getByRole("main")`). Fix the cause across all files with a script that first checks each line's text, then rerun only those specs.
6. **A guess that fails once is removed,** not retuned. Add the trap and its fix to `layers-and-e2e.md` the same day, so the next pass checks it in step 2 and never runs it.
7. **Run all contexts only twice:** once early to get the truth, once at the end to confirm. Between them rerun only touched specs.

Results of applying it (Plannix, 15 to 16 Dec): 119 reds → 36 after removing guessed lines → 5 after adding the mocks the unmocked list named → 0 to 3 per spec set; each loop was one targeted run of 2 minutes instead of a 90-minute context pass.
