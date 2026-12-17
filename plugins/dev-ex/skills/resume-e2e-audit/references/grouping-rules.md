# Grouping rules: core, extra, other

Draft for approval (17 Dec 2026). The grouping audit reads each test against these rules. A group follows the claim the test makes, never the folder it sits in.

## The question for every row

What breaks if the test is removed? A person sees a broken result on screen: core or extra. Only a number, a style or an event is wrong: other.

## Value decides the group (17 Dec 2026 owner rule)

Every test gets a value: `high` (unique, a real user goal, only e2e can catch it), `medium` (real but narrow or overlapping), `low` (redundant, trivial or repeated by another test). **Every high-value test is in core**, whether or not it is the happy path of its goal. Core is the high-value set, so a goal can have several core tests. Medium and low tests stay in extra (low ones are deletion candidates once a second reviewer confirms another test covers them). Ratings come from reading the spec, its sibling and its helpers; a second reader re-checks them before files move, because a second look disagreed on value for about one test in eight.

## Core: the happy path of one goal, and every other high-value test

- The goal's happy path is always core, and so is any other high-value test of the goal (see the value rule above). A goal is a spec file in `ui/<journey>/core/` or `extra/`, named for what the person does).
- A person does the thing they came to do and the result is visible on screen.
- Fits: «renaming a residential property shows the new name» (`edit-residential-real-estate`).
- Not core: «after a failed save the code is not asked again» (`retry-the-checkup-save-after-the-code`): an edge case.
- A goal with no core test is listed as a gap. The audit moves nothing for it: the owner decides goal by goal (write one, promote a `.main-flow` test, or confirm the goal is edge-only).

## Extra: an edge case of a goal that needs the whole system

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
