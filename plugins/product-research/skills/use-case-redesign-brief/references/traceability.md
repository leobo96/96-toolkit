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
