# Review only: reviewing an existing artifact without a designing workflow

Use this reference when the request is a review, not a build. Route to the
`use-case-review-only` use case. The designing workflows
(`use-case-create-feature`, `use-case-refresh-ui`,
`use-case-product-flow-coordination`) are for producing something; they are
not the path for judging something that already exists.

## Order of operations

1. **Resolve the artifact** (`artifact-port`): local path, URL, or page /
   artifact reference. Ask once when ambiguous — a review of the wrong target
   is worse than no review.
2. **Gate on the brief** (`model-designing`): DESIGN.md must exist, not be a
   placeholder, and the design system (tokens, components, contracts, harness)
   must be ready. If it is incomplete, the review still runs but the gap is a
   finding, never a silent pass on nothing. PRODUCT.md is read when present;
   it is a check, not a blocker.
   The lead runs the gate check and the contrast and target measurements
   and puts them in the brief: reviewers have no shell.
3. **Spawn the reviewer(s) in parallel** — never sequentially, and never
   impersonating the session that produced the artifact:
   - Canvas boards, or a static screen (built page, deck, wiki, diagram or
     illustration) → `mockup-reviewer` (V from the screen principles;
     `visual:reviewing-critique-visual`).
   - Interactive prototype → `prototype-reviewer` (owns U, exercises it; never
     judges code, never scores a canvas board).
   - `DESIGN.md` or a design system → `visual-design-reviewer` (V from the
     system principles, component completeness).
   - Both apply → both spawned together, merged into one report, no second
     visual score.
4. **Check the brief**: the report must state whether the artifact makes
   sense against PRODUCT.md (audience, job, proof ledger, anti-goals). A high
   V or a high composed design score that contradicts a stated anti-goal or
   misses the job is a finding, not a pass.
5. **Return the verdict and report.** Recommend the next step, or `none`.

## What the review must not do

- Never design, restyle or edit the artifact. It reports; the owner or builder
  fixes.
- Never grade what another lens marks fake or missing.
- Never score a heuristic or dimension it did not exercise — that is `n/a`,
  not a low score.
- Never bypass a gate: an incomplete brief or missing artifact is `BLOCKED`
  or a finding, not a passing score.
- No commit, push or deploy. Ask before opening a PR or pushing to origin/main.

## Agent budget

Spawning a reviewer is a spawn: apply the `agent budget` rule — ask once
before the first spawn of any kind unless a saved preference answers it, and
state the motivation. Review fan-out is not exempt because it is read-only.

## Wiring in a workflow

`use-case-review-only.yml` is the workflow form: identify the artifact, gate
on the brief, spawn the reviewer, route the verdict. When a designer workflow
needs an independent check it must call that use case rather than spawning a
reviewer inline, so the review is reproducible and the gate is one place.