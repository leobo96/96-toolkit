---
name: e2e-score-raising
description: "Use when scoring or raising Playwright e2e specs on the five-criteria rubric: checking edits before a test run, what worked, and when agents pay off."
user-invocable: false
---

# E2E score raising

Asked to do a whole job (not loaded only for its rules), run its workflow in `depends_on` order (paths from this skill's folder):

- e2e score to max: `../../workflows/use-case-e2e-score-to-max.yml`
- resume e2e audit: `../../workflows/use-case-resume-e2e-audit.yml`

A step naming this skill means these rules.

Process for taking a big Playwright corpus from "many rows below 10" to the cap, in the least wall-clock time. Learned on Plannix `apps/web` (about 5,000 tests, 900 spec files): 808 rows below 10 at the full rescore, about 330 fixed in one parallel round. Repo values (ports, config, contexts) come from the repo's CLAUDE.md and `working-with-plannix`; the rubric and decided rules live in the `test-architecture-rules` skill (its layers-and-e2e reference, section "Mistakes that lower a spec's score"). Read that section before scoring or fixing.

## Agent budget: implement myself is the standard

Work alone by default. Spawn subagents only when it cuts the wall-clock time by MORE TIMES than the number of agents (4 agents must save more than 4x; 12 scorers must save more than 12x). Always ask first with ask-user (agent-budget rule), with that bar stated in the option. Measured here:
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

## Where the rest lives

- `references/check-before-you-run.md`: sort every edit into proven, derived or guessed, walk the trap list, run the static gates, then the smallest run that can fail. Read it before any test run.
- `references/plan-and-preferences.md`: planning the fixes after a rescore, the owner's preferences-reading, the provisional column, the Product Decisions artifact format.
- `references/reclassify-mode.md`: `mode=reclassify`, rebuilding the core, extra and other groups.
- `references/process-and-traps.md`: the optimal process, parallel fixers, what was tried and dropped, the late phase, full-corpus runs, traps and hygiene.
- `references/scorecard-artifact-port.md`: publishing the scorecard through the port.

Resuming an audit already under way: read `references/resume-audit.md`.
