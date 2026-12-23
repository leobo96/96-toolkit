# The redesign brief deck

A brief is a report: take its order from the report structure of the
`slide-design` dependency. This file says what fills each part.

| Part | Slide | Visual |
|---|---|---|
| Summary | the few frictions that motivate the redesign, and what is in scope | boxes |
| Problem in a few highlights | the problem | at most three large figures or captures |
| Method | sources, captures used, what was not looked at | flow |
| Users and jobs | who uses it and what they try to get done | one card per job |
| Current flow | the path across screens, friction numbers marked | flow of captures |
| Frictions | serious ones (severity 3-4) grouped by job or screen, at most five slides | captures with the spots marked |
| What must survive | what works today | captures |
| Constraints | business rules, calculation limits, design system, legal | table or diagram |
| Required screens (PRD only) | the PRD screens grouped by flow: what each must do and show, its states, release and status | table per flow |
| Existing drawing (PRD with a drawing only) | what to reuse, change or add | table |
| Conclusions | scope, success measures with today's baseline or "not measured", open questions | boxes |
| Appendices | full friction inventory, request and requirement traceability, state inventory, limits | tables |

Rules:

- A serious friction that does not fit the five slides stays in the appendix.
- A constraint says why it holds and whether it can be revisited.
- Label expert findings on the slide, not only in the appendix.
- No wireframe, layout proposal or component choice anywhere. The one
  exception is an approved PRD: its screen list and the drawing it names are
  shown, attributed to them on the slide. The writer adds no proposal of
  their own.
