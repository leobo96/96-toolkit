# application

## application

# application (0.1.0)

Request-type use cases for the entry shell: add content, bugfix, create feature, docs consistency audit, refresh UI, refactor, umbrella PR ship, write docs, designer quality review. Routes each request type to the right domain role.

Source: `./plugins/application`

## Skills (20)

- [`use-case-add-content`](skills/use-case-add-content.md) — Use when the person asks to add a new page, post, or note to the personal site; request type = add content.
- [`use-case-bugfix`](skills/use-case-bugfix.md) — Use when the person asks to fix or investigate a bug, a failing test, or unexpected behavior; request type = bugfix.
- [`use-case-create-feature`](skills/use-case-create-feature.md) — Use when the person asks for a new feature, capability, or end-user-facing change that does not exist yet; request type = create feature.
- [`use-case-designer-quality-review`](skills/use-case-designer-quality-review.md) — Use when the person asks for a designer review pass, to style a surface with designer skills, or to remove AI slop from a visual output; request type = designer quality review.
- [`use-case-docs-consistency-audit`](skills/use-case-docs-consistency-audit.md) — Use when the person asks to audit docs for stale, conflicting, or duplicated content, or to check that docs and code agree; request type = docs consistency audit.
- [`use-case-idea-to-prd`](skills/use-case-idea-to-prd.md) — Use when a marketing or product idea (campaign, offer, pricing, new flow) has to become a spec and a PRD page with a decisions tab, or when new input arrives for a feature that already has one. Product thinking only, never the tracker.
- [`use-case-nonprod-error-triage`](skills/use-case-nonprod-error-triage.md) — Use when listing and triaging unresolved NON-PROD error-monitoring issues (staging, dev, personal stages), grouped by stage then category, to catch regressions before promotion; report-only. Prod is `use-case-prod-error-triage`.
- [`use-case-plan-my-cycle`](skills/use-case-plan-my-cycle.md) — Use when listing assigned cycle issues (Todo/In Progress, all teams) and proposing a ranked plan. Ends with a Plan/Decisions HTML page for approval. Never implements; an approved plan is implemented with one umbrella PR per day.
- [`use-case-prd-to-tracker-work`](skills/use-case-prd-to-tracker-work.md) — Use when a feature with a PRD page has to become or stay tracker work (milestones, macro issues, sub-issues, triage, due dates), or when the PRD page version changed and the tracker must follow.
- [`use-case-prod-error-resolution`](skills/use-case-prod-error-resolution.md) — Use when findings from a prod error triage, audit or review need fixing (one umbrella PR with one sub-PR per fix, planning first and building only after the user says yes) or when error-monitoring issues must be resolved after a fix merged. Investigation is `use-case-prod-error-triage`.
- [`use-case-prod-error-triage`](skills/use-case-prod-error-triage.md) — Use when triaging unresolved PROD error-monitoring issues (ranked by user and revenue impact) and root-causing each one; investigation only, report-only. Fixing and resolving the issues is `use-case-prod-error-resolution`.
- [`use-case-product-flow-coordination`](skills/use-case-product-flow-coordination.md) — Use when coordinating the product flow across roles: specs, reviews, canvas, prototype, code and review steps; each step is brief in, report + artifact out. The manager owns the flow and never does the step's work itself.
- [`use-case-refactor`](skills/use-case-refactor.md) — Use when the person asks to improve existing code, restructure, rename internals, or clean up without adding a capability and without anything being broken; request type = refactor.
- [`use-case-refresh-ui`](skills/use-case-refresh-ui.md) — Use when the person asks for a UI refresh, redesign pass or visual polish of a surface; request type = refresh ui.
- [`use-case-triage-dependabot`](skills/use-case-triage-dependabot.md) — Use when asked to triage open Dependabot PRs, giving one verdict per PR (READY, NEEDS-WORK or BLOCK) from the manifest diff, pin leaks, hazard packages and CI by head SHA. Report-only; needs `Base branch` and `Package manager`.
- [`use-case-triage-inbox`](skills/use-case-triage-inbox.md) — Use when asked to triage CI, error monitoring, support inbox and Linear inbox together. Opens tracker umbrella issue with 3-line TL;DR plus one table per inbox, root-causes every item, specs rest as related issues, then stops. Never implements.
- [`use-case-triage-pr-comments`](skills/use-case-triage-pr-comments.md) — Use when asked to triage the human comments on the user's own PRs (open and merged) and on the linked tracker issues, fix what they raise in one umbrella PR, and reply on the PR and the tracker.
- [`use-case-umbrella-pr-ship`](skills/use-case-umbrella-pr-ship.md) — Use when the person asks to implement work under one umbrella PR, merge sub-PRs autonomously, or ship to staging; request type = umbrella PR ship.
- [`use-case-write-docs`](skills/use-case-write-docs.md) — Use when the person asks to write documentation for a change, decision, or feature, saved as source of truth; request type = write docs.
- [`use-case-write-support-articles`](skills/use-case-write-support-articles.md) — Use when writing or revising support-center articles so the inbox's AI agent can auto-answer recurring tickets, or when mining resolved conversations for that content. Evidence-based authoring and ticket-versus-bug triage; needs the `Support inbox` key.


---

## Plugin: `application`

**20 skill(s):**

- [`use-case-add-content`](skills/use-case-add-content.md)
- [`use-case-bugfix`](skills/use-case-bugfix.md)
- [`use-case-create-feature`](skills/use-case-create-feature.md)
- [`use-case-designer-quality-review`](skills/use-case-designer-quality-review.md)
- [`use-case-docs-consistency-audit`](skills/use-case-docs-consistency-audit.md)
- [`use-case-idea-to-prd`](skills/use-case-idea-to-prd.md)
- [`use-case-nonprod-error-triage`](skills/use-case-nonprod-error-triage.md)
- [`use-case-plan-my-cycle`](skills/use-case-plan-my-cycle.md)
- [`use-case-prd-to-tracker-work`](skills/use-case-prd-to-tracker-work.md)
- [`use-case-prod-error-resolution`](skills/use-case-prod-error-resolution.md)
- [`use-case-prod-error-triage`](skills/use-case-prod-error-triage.md)
- [`use-case-product-flow-coordination`](skills/use-case-product-flow-coordination.md)
- [`use-case-refactor`](skills/use-case-refactor.md)
- [`use-case-refresh-ui`](skills/use-case-refresh-ui.md)
- [`use-case-triage-dependabot`](skills/use-case-triage-dependabot.md)
- [`use-case-triage-inbox`](skills/use-case-triage-inbox.md)
- [`use-case-triage-pr-comments`](skills/use-case-triage-pr-comments.md)
- [`use-case-umbrella-pr-ship`](skills/use-case-umbrella-pr-ship.md)
- [`use-case-write-docs`](skills/use-case-write-docs.md)
- [`use-case-write-support-articles`](skills/use-case-write-support-articles.md)
