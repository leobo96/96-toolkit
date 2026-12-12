# Example: leo-eng brief and report, filled in

Example only, written 2026-12-12 as the prototype Leonardo judged; the shape
was approved and rolled out to all fifteen agents the same day (Brief is a
mandatory section in `docs/raw_sources/contributing/agent-skeletons.md`). The
contract itself lives in `plugins/leo-agentic-manager-product/agents/leo-eng.md` (its Brief and
Report sections); this file holds no rules, and where the two disagree the
agent file wins. Names, paths and values below are invented.

## Tier M, impersonated: the brief block

Written in-session by the lead before opening the role. A spawned run would
carry the identical block as its dispatch prompt, with Transport changed.

> **Intent:** `coder`, backend lane.
> **Goal:** the invoice-export endpoint returns 409 instead of creating a second
> export when one is already running for the same account.
> **Conventions and diff base:** load the repo's conventions skill first; diff
> base is `main`.
> **Files and parallelism:** `packages/billing/src/export/` and its spec file;
> sole coder.
> **Inputs:** plan at `docs/plans/export-idempotency.md`, section 2.
> **Constraints:** the export file format and the existing 202 response shape do
> not change; no new dependency.
> **Acceptance:** a second request while an export runs gets 409 with the
> running export's id; a request after completion still creates a new export;
> spec for both cases added beside the existing export spec.
> **Outside data:** tracker issue BILL-412 (title and acceptance copied by the
> lead); allowed request: comment on BILL-412 with the outcome.
> **Transport and tier:** impersonated, tier M.
> **Lane field (backend):** no persisted change — the running-export check reads
> the existing status field.

## The matching report block

Written at close, before the lead switches role or routes the result on.

> **Outcome:** done — both acceptance cases hold.
> **Changed:** `packages/billing/src/export/handler.ts`,
> `packages/billing/src/export/handler.spec.ts`.
> **Checks:** new spec run singly, 2 passed; package typecheck, clean;
> preflight checks, passed.
> **Unverified:** behaviour under two truly simultaneous requests (no
> concurrency test in this package); the check is read-then-write.
> **Outside requests:** `tracker | save-comment | BILL-412 | 409 behaviour
> landed, concurrency caveat noted | close the loop on the issue`.
> **Open risks:** the read-then-write race above; reviewer to judge whether it
> needs a conditional write now or a follow-up.

## Tier S: the one-line brief

> `coder`, frontend lane — fix the settings page title typo ("Settigns");
> acceptance: title reads "Settings", no other copy touched.

## Missing field: the blocked report

A brief arrived with a goal but no files and no acceptance criteria, and
neither could be derived from the repo. No edits were made.

> **Outcome:** blocked — the brief names no files or modules and no acceptance
> criteria, so the scope of the change is undefined.
> **Changed:** none.
> **Checks:** none run.
> **Unverified:** everything; no work started.
> **Outside requests:** none.
> **Open risks:** none. Re-brief with the module in scope and what done looks
> like, and the run can start.
