# Request to friction traceability

Its job is to show that no request was lost.

| Request | Asked by | Grade | Job | Friction | Scope |
|---|---|---|---|---|---|

- One row per request, as asked, with its source.
- `Friction` holds the inventory number. A request with no friction gets one
  ("missing capability") or an explicit "none" with why.
- `Scope` is `in`, `out: <reason>` or `open`.
- Bugs are listed apart: they are fixed whether or not the redesign happens.
- Also list the frictions no request points at: nobody asked, users may
  still struggle.

## Requirements, with an approved PRD

| Requirement | Screen or state | Release | Status | Friction | Requests |
|---|---|---|---|---|---|

- One row per requirement. A requirement with no screen says why.
- `Status` is `decided`, `proposed` or `unverified`, apart from `Release`. A
  release the PRD gives by theme, not by requirement, is labelled deduced.
- List apart the serious frictions no requirement covers, and the
  requirements with no friction or request behind them.
