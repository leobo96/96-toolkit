# Audit: the meat-proxy cost of the role facade

Status: instrument ready, no data yet. Ten real dispatches to record, then decide.
Design and reasoning: [superpowers/specs/2026-12-12-user-agent-interface-design.md](superpowers/specs/2026-12-12-user-agent-interface-design.md), workstream B.

## What is being measured

For role modules the agent is the interface and skills are private implementation
reached through lanes. Impersonation is the default transport; spawning is the
motivated exception. The outside-data protocol copies context across the
boundary: `leo-ctpo` puts what a role needs into the brief as `Outside data`,
the role returns `Outside requests`, `leo-ctpo` applies them and logs
`Outside writes`. This audit measures what that copying costs in practice, so
the architecture question is settled by evidence instead of taste.

Out of scope, whatever the numbers say: reviewers and the QA/security sign-off
gates keep the agent interface unconditionally (independence is the point), the
parallel-reviewer invariant is untouched, only `leo-ctpo` calls adapters, and
the organigram and reporting lines do not change. Record gate/reviewer
dispatches if they happen, marked as such; they do not count toward the decision.

## Protocol

After each real dispatch of a non-gate role (impersonated or spawned), add one
row. Fill it from the run itself, not from memory later; the session-prompt
audit skill can read the transcript when a field is unclear.

- **Transport:** impersonation or spawn, and the stated motivation if spawned.
- **Outside data:** `sufficient`, or `re-dispatch` when the role returned a
  question because the brief lacked data it needed (note what was missing).
- **Report consumed:** `all`, `verdict-only`, or `partly` — how much of the
  role's report the lead actually used before acting.
- **Brief complete:** `yes`, or the declared Brief field that was missing or
  had to be derived/re-briefed (the brief/report signature rolled out
  2026-12-12 makes this countable).
- **Report shape:** `as declared`, or which declared Report field was missing,
  renamed or padded.
- **Notes:** anything the copying lost or duplicated, in one line.

Do not manufacture rows: an empty row means the dispatch has not happened yet.

## Dispatches

| # | Date | Alias / role | Transport | Outside data | Report consumed | Brief complete | Report shape | Notes |
|---|---|---|---|---|---|---|---|---|
| 1 | | | | | | | | |
| 2 | | | | | | | | |
| 3 | | | | | | | | |
| 4 | | | | | | | | |
| 5 | | | | | | | | |
| 6 | | | | | | | | |
| 7 | | | | | | | | |
| 8 | | | | | | | | |
| 9 | | | | | | | | |
| 10 | | | | | | | | |

## Decision criteria (written before the data, on purpose)

Count only non-gate, non-reviewer rows.

- **Rare** — at most 1 re-dispatch in 10, and reports mostly consumed whole:
  the facade is cheap. Close this audit with no architecture change, record the
  outcome and the numbers in `ARCHITECTURE.md` (one paragraph), and do not
  re-litigate from taste.
- **Common** — 3 or more re-dispatches in 10, or reports mostly verdict-only:
  propose the narrow change from the spec — capability aliases for non-gate
  roles resolve by default to the lane skill, loaded into the caller's context
  like a knowledge alias, and the role agent becomes an execution mode chosen
  when a spawn motivation applies. That proposal needs its own approval; this
  audit does not authorise it.
- **Between** — 2 re-dispatches, or mixed report use: record five more
  dispatches before deciding, and say so in the outcome note rather than
  forcing a verdict.

Whichever way it lands, the closing step is the same: one paragraph in
`ARCHITECTURE.md` with the measured cost and the decision, and this file marked
closed with the date. Until then, `ARCHITECTURE.md` stays as it is.
