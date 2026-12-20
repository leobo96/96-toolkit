---
name: use-case-review-only
description: Use when reviewing an existing design, visual or prototype artifact without a designing workflow — "review this design", "audit this page", "is this good?".
allowed-tools: ''
user-invocable: false
capabilities:
  inputs:
  outputs:
    - name: result
      type: string
      description: Result of the skill execution
  preconditions:
    - skill: design-reviewer
      reason: References design-reviewer in skill body
    - skill: visual-review
      reason: References visual-review in skill body
    - skill: design-model
      reason: References design-model in skill body
    - skill: artifact-publishing
      reason: References artifact-publishing in skill body
  effects:
    - asks_user: false
      writes_outside: false
  eval:
    pass_criteria:
      - Skill completes without error
      - Output matches expected format
    timeout: 60
---


# Request type: review only

Run the adversarial design review on an artifact that already exists. No designing workflow, no builder, no PR — the reviewer is spawned directly and the report is the deliverable.

## When to use

- "review this design", "is this page any good?", "audit this visually".
- A reviewer pass on output from another session, teammate or tool.
- A re-check after a fix (regression against the previous baseline).
- Someone else's artifact that needs an independent opinion before a decision.

## When not to use

- Nothing exists to review yet: route to the builder (`use-case-create-feature`, `use-case-refresh-ui`).
- A whole-app ship sweep: QA's ship sweep, not this.

## Sizing

- **Tier S** — one surface, one-line verdict.
- **Tier M** — one surface, full findings P0–P3 and the score.
- **Tier L** — multiple surfaces or a deck; plan the set first, then review per surface.

## Route

1. **Resolve the artifact** (`artifact-publishing` port): a local path, a URL, or a page/artifact reference. Ask once if ambiguous.
2. **Gate on the brief** (`design-model`): DESIGN.md must exist, not be a placeholder, and the design system must be ready. If it is incomplete, the review runs and the gap is reported as a finding; it is not silently scored against nothing. `PRODUCT.md` is read when present and is a check, not a blocker.
3. **Spawn the matching reviewer(s) in parallel** — never sequential, and never impersonating the session that produced the artifact:
   - `design-reviewer` for screens, flows and prototypes (U/V, composed design score, exercises the prototype when one exists; never judges code, never scores a canvas board).
   - `visual-review` for visual surfaces and decks (seven-dimension V, band, verdict, slop grade).
   - Both apply → both spawned together, merged into one report, no second visual score.
4. **Check against the brief.** The review must state whether the artifact makes sense against `PRODUCT.md` (audience, job, proof ledger, anti-goals). A high score that contradicts a stated anti-goal or misses the job is a finding, not a pass.
5. **Return the verdict and the report**; recommend the next step only.

## Rules

- Never design, style or edit the artifact. Report; the owner or builder fixes.
- Never score your own work or work from this session. The reviewer must be independent of whoever produced the artifact.
- No gate is bypassed: an incomplete brief or a missing artifact is reported as blocked or as a finding, not scored as good.
- No commit, push or deploy. Ask before opening a PR or pushing to origin/main.

## Report, in this order

1. Status line first: `DONE`, `DONE_WITH_CONCERNS`, `BLOCKED` or `NEEDS_CONTEXT`, one line of why when not `DONE`, with the tier line.
2. Artifact reviewed (path/URL, kind) and brief state (DESIGN.md / PRODUCT.md present or not).
3. Verdict and score — V with dimension table and band for visual; U/V and composed design score for UI/prototype; slop grade; arithmetic shown, never rounded up.
4. Findings P0 first: ID, severity, rule id or dimension, where, evidence, what is wrong, why it hurts this audience, concrete fix, confidence. Five to ten well-evidenced beat twenty vague.
5. Brief check against PRODUCT.md: what it says, what the artifact does, findings where they collide.
6. Unverified (surfaces or states not examined).
7. Recommended next step, or `none`.