# Archify-review-derived rules

These behavioral iron laws are adapted from tt-a1i/archify `.agents/skills/archify-review` (MIT). They govern review and triage decisions — how to judge whether work is worth doing — not which skill to load.

## Rules

- **Value / Cost / Impact triage.** Before accepting any issue, PR, or change request, judge it on three dimensions:
  - **Value:** What real problem does it solve? Who benefits? How often does it occur? What are the consequences? Is it worth addressing now?
  - **Cost:** Implementation and verification effort, plus the future cost of understanding, changing, and maintaining the code. Prefer existing capabilities; keep the solution proportional to the problem.
  - **Impact:** Affected behavior and modules, consequences for users and future development, whether the change improves maintainability or adds coupling and constraints.
- **Ground judgments in evidence.** Verify the target revision and relevant facts. Distinguish direct verification from existing evidence and assumptions. Choose checks that resolve key uncertainties, not checks that confirm what you already believe.
- **Explain the decision.** State whether the work is worthwhile, the approach's cost and impact, any better alternatives, and unresolved questions that matter. Give reasons and scale the detail to the importance of each concern.
- **Start with the readiness gate.** Before detailed investigation or delegation on a PR, confirm the change is review-ready (builds, tests green, scope clear). Then proceed with impact-based review.
- **Consider maintainability, complexity, compatibility, performance.** Weight these concerns according to the specific problem — don't apply them uniformly.
- **Prefer existing capabilities.** Don't add a new tool, dependency, or abstraction when an existing one can solve the problem proportionally.
