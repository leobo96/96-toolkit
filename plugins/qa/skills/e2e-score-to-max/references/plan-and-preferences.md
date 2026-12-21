# Planning after a rescore, owner preferences-reading, artifacts

## Planning the fixes after a rescore (decided 15 Dec 2026, apply as is)

1. **Rescore first** with independent read-only scorers (at most 35 specs each). Each writes durable JSON, never into the scratchpad (Orca restarts wipe it): save under `<repo>/.claude/worktrees/.logs/rescore/`. Every row below 10 gets a class: FIX, CEILING, PRODUCT, MOVE or SPLIT; PRODUCT rows carry `need`, MOVE rows carry `target`.
2. **PRODUCT rows:** group them by the product change, then put each group as a decision box in the Product Decisions artifact (Italian, a recommended option, a "no change" option, no new Italian copy assumed). I vote there; implement only the votes.
3. **MOVE rows:** pure-logic rows go to unit tests, keeping one e2e flow. Component-test candidates need a vote (the repo forbids new jsdom render tests). Tests at the ceiling that stay in e2e are filed under the audit's "Other / To component" category.
4. **Edit passes are edit-only:** no test runs of any kind (no Playwright, dev server, vitest, Storybook) until I consent again; only `pnpm run check` and oxlint. Edit only what can be shown from code to pass; otherwise skip and log it. One commit per spec, labelled `UNVERIFIED`; keep a spec-by-spec progress file in `.logs/`.
5. **Agents:** up to the number I allow (last time 4), one worktree each under `.claude/worktrees`, one dev server per worktree, 4 Playwright workers machine-wide. Expect low yield from edit-only passes on CEILING rows (about 12 of 28 provable without a run).
6. **Tests run only after my explicit consent,** stating mode, specs and workers. Revert reds that are proven yours.
7. **Publish** the scorecard to the audit artifact with a provisional column and clear caveats ("unverified"), and update the Linear issue (DEV-4019) with the `linear` CLI, in Italian. Every decision goes through ask-user.

## My preferences-reading in this work (apply without asking again)

- **Raise the max before the score** (section above). Report both numbers, with a progress bar in every report.
- **Implement myself.** No subagents unless I say so; a scorer pass over unscored rows needs my explicit go-ahead.
- **Every decision through ask-user**, 2 to 4 options, recommended first, never prose. When a decision is about visible UI, first publish 2 or 3 proposals in the Product Decisions artifact (a `.pv` preview each, Italian text), let me vote there, then implement what I voted and rescore.
- **Product changes are fine when they help users and screen readers:** an accessible name, a role, a status line, a landmark, a visible outcome. I accept them over a test ceiling, but show the proposal first when text or look changes. New visible text is always Italian and goes through me.
- **Reuse the design system.** A pill, chip or badge is the library's `Tag` (`fe-common` data-display), never a hand-styled wrapper; a paragraph is `Typography`, not a raw `p` (Biome rejects it); a landmark is a `<section>` with a name, not `role="region"`.
- **Record everything:** each decision in the Product Decisions artifact (choice, reason, files, Italian text), each rescore in the audit artifact (republish the same URL; self-rated rows say "scorer pending"), each recurring mistake in the qa `layers-and-e2e.md` list (pushed to main), a Linear issue in Italian in the "Test, CI and Dev-ex" project with the artifact links.
- **Git:** PRs draft, explicit-path `git add`, never the local-port config, one push at a time through the pre-push hook (3 to 5 minutes, touch no files meanwhile, arm one Monitor), and start the next independent action while something waits.
- **Ship by my word only:** the merge gate stops on a missing green run or a domain owner; I can override each, once, explicitly, and then the back-port to `dev` follows.

## Provisional column: never empty (decided 15 Dec 2026, apply as is)

- Every row of the audit table shows a value in "After fixes (provisional)". A row with a score: the score, +1 (capped at 10) and `*` when its spec was edited with source evidence. A row never scored: its max with `†` and a tooltip "not scored yet", never a dash. Means skip the `†` rows.
- When specs are edited, add their keys to the page's `FIXED` set in the same publish. Specs that only got a guessed assertion stay out of it.
- After publishing, open the artifact and check the Not scored rows show `†`, not `–`.

## Product Decisions artifact: format (decided 15 Dec 2026)

Follow the decisions-tab layout: it mimics the decisions tab of the PRD Regala Roadmap artifact. Keep the sheet's schema (`decisions/<id>` with `choice`, `note`, `at`), read the votes with `db_list` before implementing, and implement only what was voted.
