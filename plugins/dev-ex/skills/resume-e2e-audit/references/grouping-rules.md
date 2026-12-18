# Grouping rules: core, extra, other

Draft for approval (17 Dec 2026). The grouping audit reads each test against these rules. A group follows the claim the test makes, never the folder it sits in.

## The question for every row

What breaks if the test is removed? A person sees a broken result on screen: core or extra. Only a number, a style or an event is wrong: other.

## Standard classification (owner rule, 18 Dec 2026)

Each test gets three grades, `ux`, `goal` and `biz`, each high / medium / low, plus a one-line reason.

| Axis | High | Medium | Low |
|---|---|---|---|
| ux | a break visibly hurts many people's experience | noticeable but narrow | cosmetic nuance, invisible |
| goal | unique, a real goal or an outcome the person cannot recover from, only e2e can catch it | real but narrow or overlapping | redundant, trivial, repeated by another test |
| biz | direct money, legal or core-funnel impact | indirect | none |

- `@critical` and `.t0` tests are `goal` high automatically.
- `goal` is the old single value and decides placement (next section). `ux` and `biz` are shown and filterable; they move nothing until the owner picks a combined rule.
- Scorer brief for a full reaudit: shard by whole spec file (about 800 tests per scorer, at most 5), input rows `{file,line,title,journey,group,value,critical}`, output `{i,ux,goal,biz,why}` per row in input order, JSON under `.logs/reaudit3/`. Scorers are read-only; the main session merges and spot-checks. Cosmetic specs lean on `ux`, analytics specs on `biz`.

## Value decides the group (the `goal` grade; owner rule, 18 Dec 2026, final)

Every test gets one grade for the user goal. The edge flag is a badge only; it never decides placement.

- **Grade:** `high` (unique, a real user goal, only e2e can catch it), `medium` (real but narrow or overlapping), `low` (redundant, trivial or repeated by another test). An edge test is `high` only if a user can really hit the case. A test in a `.t0` file or tagged `@critical` is `high` automatically.
- **Placement:** core = every `high` test, edge cases included. Extra = every `medium` and `low` test. Other as in the table below. `.t0` files and `@critical` tests stay where they are.
- **History:** the same day the owner first chose "core = high and not edge", then reverted to "all high value is core". The first version needed a hand check of the keyword edge flag (428 high-edge tests were wrongly in core by keyword); with the final rule the flag does not matter.
- **Loops and directives:** a `for` loop that makes several tests, or a file with a file-level directive, cannot be split by title; the node goes with its majority grade. Split it by hand when one variant must move.
- **Size caps:** core 8 tests per file, extra 20, other 20 (cosmetic in `e2e/cosmetic/<journey>/`).

## Core: every high-value test (edge cases included)

- The goal's happy path is always core, and so is any other high-value test of the goal (see the rule above). A goal is a spec file in `ui/<journey>/core/` or `extra/`, named for what the person does.
- A person does the thing they came to do and the result is visible on screen.
- Fits: «renaming a residential property shows the new name» (`edit-residential-real-estate`).
- Not core: «after a failed save the code is not asked again» (`retry-the-checkup-save-after-the-code`): an edge case.
- A goal with no core test is listed as a gap. The audit moves nothing for it: the owner decides goal by goal (write one, promote a `.main-flow` test, or confirm the goal is edge-only).

## Extra: every medium or low test

- A failure, a timing, a variant or a state change, where browser, router, network and server together are what the test protects.
- Fits: «Roadmap checkout link (check-up v4 off) stays on the checkout» (`land-where-the-link-points-after-signup`); «still links to the bank-transfer invoice when the Stripe read fails» (`see-payment-pages-links-history-and-skeletons`, in core today).
- Common factor of core and extra: the claim is a result on screen that only e2e can see.

## Other: the claim does not need e2e

| Group | The claim is | Example |
|---|---|---|
| `other/to-unit` | logic a unit or component test covers | «a double click on a slow checkout opens a single payment session» (`buy-the-gift-pack`) |
| `other/cosmetic` | geometry or style only | «no card inside a card» (`keep-page-layout`) |
| `other/analytics` | an event was sent | «each «Avanti» tells the funnel its screen once» (`track-checkup-run-per-step-tracking`) |
| `other/harness` | the test setup itself | |
| `other/kept-in-e2e` | needs e2e but has no on-screen result (URL, request count, head tag, third-party popup) | «leaving another area for settings changes the URL at once» (`navigate-settings`) |

Cosmetic and analytics folders are audited by claim, not trusted by name: a cosmetic test whose claim is a visible user result moves to extra; a claim that is only a style number stays in other.

## Audit output

Read-only, per goal. For each test: today's group, proposed group, one line of evidence. A diff of the changes, a list of goals with no core test (nothing moved), and a list of goals with more than one core test. No file moves until the owner votes on the diff.

## Cap rule (unchanged)

A test may keep a max below 10 only in `other` (quarantined `fixme` waiting on a named ticket is the one exception in core and extra).
