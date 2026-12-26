# product-research

## product-research

# product-research (1.0.0)

Product research skills catalogue: idea to PRD, PRD to tracker work, tracker issues, PRODUCT.md context, product email practices, PLG, site UI refresh, PRD review, and the ux-researcher persona.

Source: `./plugins/product-research`

## Skills (12)

- [`issue-tracker-creating`](skills/issue-tracker-creating.md) — Use when authoring a tracker issue in two parts (engineer view, then agent context); tracker, key and language come from the parent issue or the repo's vocabulary, with the tracker's tools reached through the `tracker` dependency.
- [`practices-emailing`](skills/practices-emailing.md) — Use when deciding product email strategy before any template is built - which emails to send, the transactional catalog, lifecycle and marketing emails, signup and capture forms, list management and unsubscribes, and legal compliance (CAN-SPAM, GDPR, CASL).
- [`init-product-context`](skills/init-product-context.md) — Use when initializing or updating a project's PRODUCT.md context layer - audience and jobs, surfaces and modes, proof ledger, constraints, anti-goals, success signals - before design or copy work. Not for page review, copywriting, or a feature PRD.
- [`plg-generating`](skills/plg-generating.md) — Use when planning or reviewing product-led growth for a feature - design a PLG strategy from an issue, or audit an implementation against PLG principles.
- [`pm-reviewer-agent-soul`](skills/pm-reviewer-agent-soul.md) — Use when auditing PM output — PRD pages, tracker completeness, acceptance criteria
- [`reviewing`](skills/reviewing.md) — Use when reviewing PM output — auditing a PRD page written by ux-researcher (problem statement, success metrics, acceptance criteria, tracker linkage, edge cases) and scoring each finding P0 to P3. Sidecar review of ux-researcher work; reports to the dispatching lead when complete.
- [`use-case-refresh-site-ui`](skills/use-case-refresh-site-ui.md) — Use when refreshing the site UI per DESIGN.md tokens.
- [`use-case-idea-to-prd`](skills/use-case-idea-to-prd.md) — Use when a marketing or product idea (campaign, offer, pricing, new flow) has to become a spec and a PRD page with a decisions tab, or when new input arrives for a feature that already has one. Product thinking only, never the tracker.
- [`use-case-plan-my-cycle`](skills/use-case-plan-my-cycle.md) — Use when listing assigned cycle issues (Todo/In Progress, all teams) and proposing a ranked plan. Ends with a Plan/Decisions HTML page for approval. Never implements; an approved plan is implemented with one umbrella PR per day.
- [`use-case-prd-to-tracker-work`](skills/use-case-prd-to-tracker-work.md) — Use when a feature with a PRD page has to become or stay tracker work (milestones, macro issues, sub-issues, triage, due dates), or when the PRD page version changed and the tracker must follow.
- [`use-case-product-flow-coordination`](skills/use-case-product-flow-coordination.md) — Use when coordinating the product flow across roles: specs, reviews, canvas, prototype, code and review steps; each step is brief in, report + artifact out. The manager owns the flow and never does the step's work itself.
- [`ux-researcher-agent-soul`](skills/ux-researcher-agent-soul.md) — Use when product scope or user-research insight is needed — decides scope, priorities and trade-offs, gathers user evidence, and hands implementation and design work to the lead that dispatched it.

## Commands (3)

- [`issue-tracker-creating`](../../../plugins/product-research/commands/issue-tracker-creating/) — Use when authoring a tracker issue in two parts (engineer view, then agent context) — the `issue-tracker-creating` skill in `product-research`; see that skill for full rules, steps and output.
- [`init-product`](../../../plugins/product-research/commands/init-product/) — Use when initializing or updating a project's PRODUCT.md context layer — the `init-product-context` skill in `product-research`; see that skill for full rules, steps and output.
- [`plan-my-cycle`](../../../plugins/product-research/commands/plan-my-cycle/) — Use when running the `use-case-plan-my-cycle` skill by command (plan the current cycle, page in the user's language). Alias for that skill. See the skill for full rules, steps and output.

## Agents (2)

- [`pm-reviewer`](agents/pm-reviewer.md) — PM-review agent: audits the PM work product (PRD pages, tracker completeness, acceptance-criteria clarity, tracker linkage and edge cases) and outputs a scored PRD audit report. Sidecar oversight of ux-researcher — never downstream, never writes production code.
- [`ux-researcher`](agents/ux-researcher.md) — Product lead: decides PRDs from ideas, turns PRDs into tracker work, creates tracker issues, and hands design and implementation needs to the lead that dispatched it. Never writes production code and never dispatches another product role directly.


---

## Plugin: `product-research`

**12 skill(s):**

- [`issue-tracker-creating`](skills/issue-tracker-creating.md)
- [`practices-emailing`](skills/practices-emailing.md)
- [`init-product-context`](skills/init-product-context.md)
- [`plg-generating`](skills/plg-generating.md)
- [`pm-reviewer-agent-soul`](skills/pm-reviewer-agent-soul.md)
- [`reviewing`](skills/reviewing.md)
- [`use-case-refresh-site-ui`](skills/use-case-refresh-site-ui.md)
- [`use-case-idea-to-prd`](skills/use-case-idea-to-prd.md)
- [`use-case-plan-my-cycle`](skills/use-case-plan-my-cycle.md)
- [`use-case-prd-to-tracker-work`](skills/use-case-prd-to-tracker-work.md)
- [`use-case-product-flow-coordination`](skills/use-case-product-flow-coordination.md)
- [`ux-researcher-agent-soul`](skills/ux-researcher-agent-soul.md)
