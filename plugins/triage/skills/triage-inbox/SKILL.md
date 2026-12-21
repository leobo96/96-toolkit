---
name: triage-inbox
description: Use when asked to triage CI, error monitoring, support inbox and Linear inbox together. Opens tracker umbrella issue with 3-line TL;DR plus one table per inbox, root-causes every item, specs rest as related issues, then stops. Never implements.
argument-hint: "[--since 7d]"
allowed-tools: ''
user-invocable: true
capabilities:
  inputs:
    - name: --since
      type: string
      required: false
      description: --since 7d
  outputs:
    - name: issue
      type: string
      description: Created or updated issue reference
  preconditions:
    - skill: use-case-write-support-articles
      reason: References use-case-write-support-articles in skill body
    - skill: triage-sentry-nonprod
      reason: References triage-sentry-nonprod in skill body
    - skill: triage-pr-comments
      reason: References triage-pr-comments in skill body
    - skill: triage-sentry-prod
      reason: References triage-sentry-prod in skill body
    - skill: tracker
      reason: Requires tracker dependency port
    - skill: artifact-publishing
      reason: Publishes the Decisions for you page; falls back to a local file when the host is not connected
  effects:
    - asks_user: true
      writes_outside: false
  eval:
    pass_criteria:
      - Skill completes without error
      - Output matches expected format
    timeout: 60
---

# Triage inbox

Dispatcher over four inboxes — CI, error monitoring (Sentry), support inbox (Intercom), Linear inbox (not review requests). Always in that order. Opens an umbrella issue, documents every item, ranks and groups into spec sub-issues, then stops. Never implements: no worktree, no code edit, no branch, no PR.

Values: repo vocabulary keys Error monitoring, Support inbox, Tracker, Tracker key, Base branch, Release branch, Issue language. Commands in `references/triage-inbox-execution.md`.

## No subagents

Never spawns subagents. All work is done by the session itself, one item after another; only the pulls (step 1) run in parallel.

## Deeper checks are default-accepted

Every deeper check that is read-only or runs on a non-prod stage is done by default, in the same run, without asking: customer records read with the read-only AWS profile (identity check first, ids only), catalog lookups by bare ISIN, CloudWatch logs, Sentry replays, a staging proof. Never put "should I run these checks?" to the person. Only a write, a prod apply or a missing credential is a stop (`blocked: <exact blocker>`).

## "Not done" is a step, not an end state

The run keeps a working "Not done" list from step 1 (every check, draft, read, proof, page, publish or decision not finished). Before the report it empties that list: each item is done in the run when it is the agent's, or becomes a row with `blocked: <exact blocker>` plus a tracker issue under the umbrella's relations. The final report lists only blocked rows with their issue.

## CLI first

Every read/write goes through a CLI when one covers it; MCP tool is fallback only. Linear through `linear`, support inbox through `intercom`, CI/PRs through `gh`, AWS through `aws`, error monitor through `sentry-cli` or API.

## Autonomous run (no interruption)

Unattended, trigger to report: no ask-user, no wait, never ends on a question. Every "ask" becomes a decision box in the "Decisions for you" artifact; a source that fails is "not collected: <why>" while the run goes on. Rules: `references/triage-inbox-execution.md`, "Autonomous run" and "Run to completion: detailed rules".

## 1. Collect (read-only, no ask)

Pull the four inboxes in parallel and **completely**: every page of every source, never a first page or a sample; a source that cannot be pulled whole is "not collected: <why>", not a partial table. Then hand off per row: failing CI to the CI-failure fixing skill; error monitoring to `triage-sentry-prod`/`triage-sentry-nonprod`; support tickets to `use-case-write-support-articles` when recurring, else a bug row; Linear PR rows go to `triage-pr-comments`. Pull mechanics: `references/triage-inbox-execution.md`, "Pulls". Zero items anywhere: report it, create nothing, stop.

## 2. Open the umbrella issue (first write)

Load `tracker` dependency, follow its issue-authoring rules. Create umbrella issue titled for outcome and date ("Triage inbox <name> <date>"). TL;DR of exactly 3 lines at top: what is broken and who is hit; what the run did; what needs a person. One section per inbox, each a collapsible block closed by default (`+++ heading` … `+++`) holding one table: status emoji, Original issue, Indagine, Linear issue. Every source id (Intercom conversation, Sentry permalink, run, PR) in an `Original issue` cell is a link, all ids when a row lists several. Every row whose outcome is `defer` is ⏸️ and moves out of its inbox table into one collapsible section `Rimandate` (extra column `Inbox`), Sentry rows included.

The umbrella is always assigned to the person and in the current cycle, set at creation: `linear issue create --assignee @me --cycle active --state "In Progress" --priority urgent --team <Tracker key>`. After creating it, read it back (`linear api 'query{issue(id:"<key>"){state{name} cycle{number} assignee{name}}}'`) and check `Assignee` is the person, `Cycle` is the active one and the status is `In Progress`; a miss is fixed in the same step with `linear issue update <key> --assignee @me --cycle active --state "In Progress"`. The umbrella is never left in Backlog or Triage.

## 3. Investigate every item, one comment each

Investigate until the only decision left on a bug is fix now or fix later. An item is investigated when its comment names the event, code or records read and ends in a verified cause (or "unclear") plus a fix-ready brief: files, test layer, size tier (S, M or L), risk, and what happens if it waits (users hit, recurrence). Leave one comment on umbrella per item: source/id, evidence, root cause with file:line, class, impact, proposed outcome.

## 4. Rank

Rank in one table in umbrella's agent block: inbox, item, evidence, impact, class, outcome. Order: prod user/revenue impact, then CI red on base/release branch, then customer-reported, then non-prod errors.

## 5. Group and spec

Group items sharing root cause across sources: same title with different ids is one group, "same root cause" only after comparing stack traces. For each group whose outcome is fix/quarantine/defer, create a spec issue related to the umbrella (never a child: no `--parent`; link it with `linear issue relation add <SPEC> related <UMBRELLA>`) so implementer needs no re-investigation. Answer-customer and already-fixed get no sub-issue, listed in plan. **Propose-resolve rows of the Sentry section (log-only, noise) each get a noise-filter proposal** in their umbrella comment: the smallest code change that stops the event arriving, chosen from: an entry in the web filters (`apps/web/sentry-filters.ts` or the repo's equivalent), a lower log level at the emitting line, a `beforeSend` rule in the backend, or none when the event is a real signal (say why). Name the file and line, the message or tag the filter matches, and what it could hide (a regression with the same message). Proposals sharing a place go in one spec issue related to the umbrella (one task: add these filters, with a test per filter). The run only proposes: no filter is applied, no monitor is touched, and the issue is resolved by the person.

## 6. Global plan

When every group spec'd, write plan in umbrella's agent block: fix order, dependencies, what runs parallel, rows needing prod go/schema step, build mechanics:

- one umbrella PR into Base branch, opened as draft;
- **exactly one PR per triage run, and it is the umbrella PR.** Every fix goes into it as a commit. Never a second or third PR. Before opening any PR run `gh pr list --head <umbrella branch>` and `gh pr list --search "<umbrella key>"`: if the umbrella PR exists, commit to its branch. Before the final report, count the open PRs that name the umbrella key: the count must be 1;
- every follow-up goes into same umbrella PR, never second PR, never left undone;
- Leftovers leave umbrella: issue umbrella PR didn't fix (cause unverified, no code change, data case, decision pending) moved to tracker's triage status, detached from the umbrella (`linear issue relation delete`); copy investigation into issue as one comment titled with origin (umbrella key, date);
- Clean umbrella at end: rewrite it to its final state, as `references/triage-inbox-execution.md`, "Clean umbrella at end", says;
- one worktree per sub-issue, branched off umbrella branch, each squashed into it; sub-PRs never run CI;
- checks to run at end, "to do after fix" list (customer replies).

## 7. Stop and report

**Last step:** create or update the planning decision artifact (`references/triage-inbox-execution.md`, "Decisions for you") after the completion gate; the chat report ends with its link.
**Completion gate first:** run the checks of `references/triage-inbox-execution.md`, "Completion gate" (comment per row, no placeholder comment, evidence and fix-ready brief per item); fix what fails, then report.
**Write only to the tracker issues this run created/edits (umbrella, comments, sub-issues).** Every other system read-only: no resolve/ignore/assign/note in error monitor, no support-inbox reply (the one allowed write is the draft note below), no PR comment, no repo write. Log-only/already-fixed/vendor-transient item gets proposed outcome in umbrella comment/table; person resolves it. Do not implement. Do not reply to customers.

## After the run

Intercom replies: for every Intercom ticket the customer is waiting on, the run writes the draft reply as one tracker comment on the umbrella (status only: never "done" for unshipped work; the person sends it). The same draft is also posted as an internal note on the Intercom conversation (default; `message_type=note` as in `support-inbox-intercom`), unless the person says otherwise. Bugs/questions and feature requests each get one comment holding all their drafts, every draft headed by the conversation id. The row is marked done and moves to its own section, **Intercom, solo risposta all'utente** (the section is always in the umbrella, even with no row: then one line "nessuna risposta da inviare"), each row linking its draft; Sentry rows: an item the person resolves in error monitoring as "resolved in next release" counts as completed: mark its row done and close its tracker issue. A row whose item still needs a manual step (a data fix, a decision) stays open. One PR only: a run that ended with several PRs for one umbrella merges them into the umbrella branch.
