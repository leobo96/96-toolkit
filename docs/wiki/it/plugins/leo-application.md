# leo-application

## leo-application

# leo-application (0.1.0)

Request-type use cases for the entry shell: add content, bugfix, create feature, docs consistency audit, refresh UI, refactor, umbrella PR ship, write docs, designer quality review. Routes each request type to the right domain role.

Source: `./plugins/leo-application`

## Skills (20)

- [`leo-use-case-add-content`](skills/leo-use-case-add-content/) — Use when the person asks to add a new page, post, or note to the personal site; request type = add content.
- [`leo-use-case-bugfix`](skills/leo-use-case-bugfix/) — Use when the person asks to fix or investigate a bug, a failing test, or unexpected behavior; request type = bugfix.
- [`leo-use-case-create-feature`](skills/leo-use-case-create-feature/) — Use when the person asks for a new feature, capability, or end-user-facing change that does not exist yet; request type = create feature.
- [`leo-use-case-designer-quality-review`](skills/leo-use-case-designer-quality-review/) — Use when the person asks for a designer review pass, to style a surface with designer skills, or to remove AI slop from a visual output; request type = designer quality review.
- [`leo-use-case-docs-consistency-audit`](skills/leo-use-case-docs-consistency-audit/) — Use when the person asks to audit docs for stale, conflicting, or duplicated content, or to check that docs and code agree; request type = docs consistency audit.
- [`leo-use-case-idea-to-prd`](skills/leo-use-case-idea-to-prd/) — Use when a marketing or product idea (campaign, offer, pricing, new flow) has to become a spec and a PRD page with a decisions tab, or when new input arrives for a feature that already has one. Product thinking only, never the tracker.
- [`leo-use-case-nonprod-error-triage`](skills/leo-use-case-nonprod-error-triage/) — Use when listing and triaging unresolved NON-PROD error-monitoring issues (staging, dev, personal stages), grouped by stage then category, to catch regressions before promotion; report-only. Prod is `leo-use-case-prod-error-triage`.
- [`leo-use-case-plan-my-cycle`](skills/leo-use-case-plan-my-cycle/) — Use when listing assigned cycle issues (Todo/In Progress, all teams) and proposing a ranked plan. Ends with a Plan/Decisions HTML page for approval. Never implements; an approved plan is implemented with one umbrella PR per day.
- [`leo-use-case-prd-to-tracker-work`](skills/leo-use-case-prd-to-tracker-work/) — Use when a feature with a PRD page has to become or stay tracker work (milestones, macro issues, sub-issues, triage, due dates), or when the PRD page version changed and the tracker must follow.
- [`leo-use-case-prod-error-resolution`](skills/leo-use-case-prod-error-resolution/) — Use when findings from a prod error triage, audit or review need fixing (one umbrella PR with one sub-PR per fix, planning first and building only after the user says yes) or when error-monitoring issues must be resolved after a fix merged. Investigation is `leo-use-case-prod-error-triage`.
- [`leo-use-case-prod-error-triage`](skills/leo-use-case-prod-error-triage/) — Use when triaging unresolved PROD error-monitoring issues (ranked by user and revenue impact) and root-causing each one; investigation only, report-only. Fixing and resolving the issues is `leo-use-case-prod-error-resolution`.
- [`leo-use-case-product-flow-coordination`](skills/leo-use-case-product-flow-coordination/) — Use when coordinating the product flow across roles: specs, reviews, canvas, prototype, code and review steps; each step is brief in, report + artifact out. The manager owns the flow and never does the step's work itself.
- [`leo-use-case-refactor`](skills/leo-use-case-refactor/) — Use when the person asks to improve existing code, restructure, rename internals, or clean up without adding a capability and without anything being broken; request type = refactor.
- [`leo-use-case-refresh-ui`](skills/leo-use-case-refresh-ui/) — Use when the person asks for a UI refresh, redesign pass or visual polish of a surface; request type = refresh ui.
- [`leo-use-case-triage-dependabot`](skills/leo-use-case-triage-dependabot/) — Use when asked to triage open Dependabot PRs, giving one verdict per PR (READY, NEEDS-WORK or BLOCK) from the manifest diff, pin leaks, hazard packages and CI by head SHA. Report-only; needs `Base branch` and `Package manager`.
- [`leo-use-case-triage-inbox`](skills/leo-use-case-triage-inbox/) — Use when asked to triage CI, error monitoring, support inbox and Linear inbox together. Opens tracker umbrella issue with 3-line TL;DR plus one table per inbox, root-causes every item, specs rest as related issues, then stops. Never implements.
- [`leo-use-case-triage-pr-comments`](skills/leo-use-case-triage-pr-comments/) — Use when asked to triage the human comments on the user's own PRs (open and merged) and on the linked tracker issues, fix what they raise in one umbrella PR, and reply on the PR and the tracker.
- [`leo-use-case-umbrella-pr-ship`](skills/leo-use-case-umbrella-pr-ship/) — Use when the person asks to implement work under one umbrella PR, merge sub-PRs autonomously, or ship to staging; request type = umbrella PR ship.
- [`leo-use-case-write-docs`](skills/leo-use-case-write-docs/) — Use when the person asks to write documentation for a change, decision, or feature, saved as source of truth; request type = write docs.
- [`leo-use-case-write-support-articles`](skills/leo-use-case-write-support-articles/) — Use when writing or revising support-center articles so the inbox's AI agent can auto-answer recurring tickets, or when mining resolved conversations for that content. Evidence-based authoring and ticket-versus-bug triage; needs the `Support inbox` key.


---

## Plugin: `leo-application`

**20 skill(s):**

- [`leo-use-case-add-content`](skills/leo-use-case-add-content.md)
- [`leo-use-case-bugfix`](skills/leo-use-case-bugfix.md)
- [`leo-use-case-create-feature`](skills/leo-use-case-create-feature.md)
- [`leo-use-case-designer-quality-review`](skills/leo-use-case-designer-quality-review.md)
- [`leo-use-case-docs-consistency-audit`](skills/leo-use-case-docs-consistency-audit.md)
- [`leo-use-case-idea-to-prd`](skills/leo-use-case-idea-to-prd.md)
- [`leo-use-case-nonprod-error-triage`](skills/leo-use-case-nonprod-error-triage.md)
- [`leo-use-case-plan-my-cycle`](skills/leo-use-case-plan-my-cycle.md)
- [`leo-use-case-prd-to-tracker-work`](skills/leo-use-case-prd-to-tracker-work.md)
- [`leo-use-case-prod-error-resolution`](skills/leo-use-case-prod-error-resolution.md)
- [`leo-use-case-prod-error-triage`](skills/leo-use-case-prod-error-triage.md)
- [`leo-use-case-product-flow-coordination`](skills/leo-use-case-product-flow-coordination.md)
- [`leo-use-case-refactor`](skills/leo-use-case-refactor.md)
- [`leo-use-case-refresh-ui`](skills/leo-use-case-refresh-ui.md)
- [`leo-use-case-triage-dependabot`](skills/leo-use-case-triage-dependabot.md)
- [`leo-use-case-triage-inbox`](skills/leo-use-case-triage-inbox.md)
- [`leo-use-case-triage-pr-comments`](skills/leo-use-case-triage-pr-comments.md)
- [`leo-use-case-umbrella-pr-ship`](skills/leo-use-case-umbrella-pr-ship.md)
- [`leo-use-case-write-docs`](skills/leo-use-case-write-docs.md)
- [`leo-use-case-write-support-articles`](skills/leo-use-case-write-support-articles.md)
