# product-research (1.0.0)

Product research skills catalogue: idea to PRD, PRD to tracker work, tracker issues, PRODUCT.md context, product email practices, PLG, site UI refresh, PRD review, and the ux-researcher persona.

Source: `./plugins/product-research`

## Skills (13)

- [`cycle-planning`](skills/cycle-planning/) — Use when listing assigned cycle issues (Todo/In Progress, all teams) and proposing a ranked plan, optionally laid out by day of the week (--week). Ends with a Plan/Decisions HTML page for approval. Never implements; an approved plan is implemented with one umbrella PR per day.
- [`feature-evidence-gathering`](skills/feature-evidence-gathering/) — Use when what users asked about a feature, how strong the evidence is and what the feature does today must be collected, before a product discovery report or a redesign brief.
- [`issue-tracker-creating`](skills/issue-tracker-creating/) — Use when authoring a tracker issue in two parts (engineer view, then agent context); tracker, key and language come from the parent issue or the repo's vocabulary, with the tracker's tools reached through the `tracker` dependency.
- [`plan-braining`](skills/plan-braining/) — Use when a request needs a plan before implementation: one-line, 5-bullet or spec-first plan by task size, with go-ahead at medium and large.
- [`plg-generating`](skills/plg-generating/) — Use when planning or reviewing product-led growth for a feature - design a PLG strategy from an issue, or audit an implementation against PLG principles.
- [`pm-reviewer-agent-soul`](skills/pm-reviewer-agent-soul/) — Use when auditing PM output — PRD pages, tracker completeness, acceptance criteria
- [`practices-emailing`](skills/practices-emailing/) — Use when deciding product email strategy before any template is built - which emails to send, the transactional catalog, lifecycle and marketing emails, signup and capture forms, list management and unsubscribes, and legal compliance (CAN-SPAM, GDPR, CASL).
- [`prd-reviewing`](skills/prd-reviewing/) — Use when reviewing PM output — auditing a PRD page written by ux-researcher (problem statement, success metrics, acceptance criteria, tracker linkage, edge cases) and scoring each finding P0 to P3. Sidecar review of ux-researcher work; reports to the dispatching lead when complete.
- [`prd-work-planning`](skills/prd-work-planning/) — Use when mapping a PRD page to tracker work: milestones, macro issues, sub-issues, triage, due dates, and keeping the tracker in step with a new page version.
- [`product-context-initializing`](skills/product-context-initializing/) — Use when reading or writing a project's PRODUCT.md context layer - audience and jobs, surfaces and modes, proof ledger, constraints, anti-goals, success signals.
- [`product-discovering`](skills/product-discovering/) — Use when judging a feature request, customer asks or a redesign question before any spec or design: sources, user questions, the decision method and the report.
- [`product-researcher-agent-soul`](skills/product-researcher-agent-soul/) — Use when product scope or user-research insight is needed — decides scope, priorities and trade-offs, gathers user evidence, and hands implementation and design work to the lead that dispatched it.
- [`redesign-briefing`](skills/redesign-briefing/) — Use when assembling what a redesign must solve and respect - user requests, UX frictions, constraints and approved PRD requirements - in the starting report for the designer.

## Commands (3)


## Agents (2)

- [`pm-reviewer`](agents/pm-reviewer.md) — PM-review agent: audits the PM work product (PRD pages, tracker completeness, acceptance-criteria clarity, tracker linkage and edge cases) and outputs a scored PRD audit report. Sidecar oversight of ux-researcher — never downstream, never writes production code.
- [`ux-researcher`](agents/ux-researcher.md) — Product lead: decides PRDs from ideas, turns PRDs into tracker work, creates tracker issues, and hands design and implementation needs to the lead that dispatched it. Never writes production code and never dispatches another product role directly.
