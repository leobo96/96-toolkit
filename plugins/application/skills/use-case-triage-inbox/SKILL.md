---
name: use-case-triage-inbox
description: Use when asked to triage CI, error monitoring, support inbox and Linear inbox together. Opens tracker umbrella issue with 3-line TL;DR plus one table per inbox, root-causes every item, specs rest as related issues, then stops. Never implements.
argument-hint: "[--since 7d]"
allowed-tools: ''
user-invocable: false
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
    - skill: use-case-nonprod-error-triage
      reason: References use-case-nonprod-error-triage in skill body
    - skill: use-case-triage-pr-comments
      reason: References use-case-triage-pr-comments in skill body
    - skill: use-case-prod-error-triage
      reason: References use-case-prod-error-triage in skill body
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

Dispatcher over four inboxes (support shows as bugs/questions and feature requests), always in order: **CI**, **error monitoring** (Sentry), **support inbox** (Intercom), the person's own **Linear inbox** (every notification except requests for their review, via `linear` CLI). Opens an umbrella issue, documents every item, ranks and groups into spec sub-issues, then stops. Never implements: no worktree, no code edit, no branch, no PR.

Values: repo vocabulary keys `Error monitoring`, `Support inbox`, `Tracker`, `Tracker key`, `Base branch`, `Release branch`, `Issue language`. Commands in `references/triage-inbox-execution.md`.

## CLI first
Every read/write goes through a CLI when one covers it; MCP tool is fallback only. Linear through `linear`, support inbox through `intercom`, CI/PRs through `gh`, AWS through `aws`, error monitor through `sentry-cli` or API. Check CLI is installed before using MCP; fall back only when no CLI covers it.

## Autonomous run (no interruption)
Unattended, trigger to report: no ask-user, no wait, never ends on a question. Every "ask" or "stop and ask" below becomes a decision box in the "Decisions for you" artifact (proposal in the item's comment, the judgment write left undone), and a source that fails is "not collected: <why>" while the run goes on. Detailed rules: `references/triage-inbox-execution.md`, "Autonomous run" and "Run to completion: detailed rules".

## 1. Collect (read-only, no ask)
Pull the four inboxes in parallel and **completely**: every page of every source (Intercom is paginated and slow: `scripts/intercom_pull.py` does the pull, the completeness check and the section split, see `references/`), never a first page or a sample; a source that cannot be pulled whole is "not collected: <why>", not a partial table. Then hand off per row: failing CI to the CI-failure fixing skill; error monitoring to `use-case-prod-error-triage` and `use-case-nonprod-error-triage`; support tickets to `use-case-write-support-articles` when recurring, else a bug row; the Linear inbox is read directly with the `linear` CLI, its PR rows go to `use-case-triage-pr-comments`. Pull mechanics: `references/triage-inbox-execution.md`, "Pulls". Zero items across all inboxes: report that, create nothing, stop.

## 2. Open the umbrella issue (first write)
Load `tracker` dependency, follow its issue-authoring rules. Create umbrella issue (current cycle, urgent, assigned to me: see step 5) titled for outcome and date ("Triage inbox <name> <date>"). TL;DR of exactly 3 lines at top: what is broken and who is hit; what the run did; what needs a person. One section per inbox (CI, Sentry, Intercom bugs/questions, Intercom feature requests, Intercom provider pending, Linear inbox), each a collapsible block closed by default (`+++ heading` … `+++`) holding one table: status emoji, Original issue, Indagine, Linear issue. Status emoji: ⬜ todo, 🔄 in progress, ✅ done, ⏸️ postponed. Every ⏸️ row goes to its own collapsible section `Rimandati` (extra column `Inbox`), out of its inbox table; only the provider-pending section keeps its own ⏸️ rows. A Linear inbox item that needs an answer is ✅ once the reply is given. Every source id (Intercom conversation, Sentry permalink, run, PR) in an `Original issue` cell is a link, all ids when a row lists several; a script counts the unlinked rows in the saved description before the report and the count must be 0. Umbrella shape: `references/triage-inbox-execution.md`, "Umbrella shape".

## 3. Investigate every item, one comment each
Never stop after top item; never ask which is next. **Investigate deep enough that the person never decides whether to investigate more: the only decision left on a bug is fix now or fix later.** An item is investigated when its comment names the event, code or records read and ends in a verified cause (or `unclear` with every check run, the reproduction attempted and the exact missing input) plus a fix-ready brief: files, test layer, size tier (S, M or L), risk, and what happens if it waits (users hit, recurrence). A comment that only restates the list line ("Non indagato", "da indagare") is not an investigation, and the run does not report "completed" while one exists: see `references/triage-inbox-execution.md`, "Completion gate" and "Depth and the fix-now decision". Items independent, investigate in parallel with read-only subagents, one brief per item. Run root-cause checks to the end: reference data, customer's own records, history, logs, day's commits, staging reproduction, recompute of moving numbers — all read-only, no asking. Leave one comment on umbrella per item: source/id, evidence, root cause with file:line or "unclear" naming each check run with result, class, impact, proposed outcome. Classes: regression, outdated, flaky, unclear, log-only, support-question. Outcomes: fix (names files + test layer), propose-resolve (log-only: proposal written, monitor not touched), quarantine (flaky), defer, answer customer, already fixed (names commit). Root-cause checks: `references/triage-inbox-execution.md`, "Root-cause checks" and "Investigation".

## 4. Rank
After every item has its comment, rank them in one table in umbrella's agent block: inbox, item, evidence, impact, class, outcome. Order: prod user/revenue impact, then CI red on base/release branch, then customer-reported, then non-prod errors.

## 5. Group and spec
Group items sharing root cause across sources: same title with different ids is one group, "same root cause" only after comparing stack traces. For each group whose outcome is fix/quarantine/defer, create a spec issue related to the umbrella (never a child: no `--parent`; link it with `linear issue relation add <SPEC> related <UMBRELLA>`) so implementer needs no re-investigation. Propose-resolve, answer-customer, already-fixed get no sub-issue, listed in plan. Issue tree: `references/triage-inbox-execution.md`, "Issue tree".

## 6. Global plan
When every group spec'd, write plan in umbrella's agent block replacing draft: fix order, dependencies, what runs parallel, rows needing prod go/schema step, build mechanics:
- one umbrella PR into Base branch, opened as draft;
- every follow-up goes into same umbrella PR, never second PR, never left undone;
- Leftovers leave umbrella: issue umbrella PR didn't fix (cause unverified, no code change, data case, decision pending) moved to tracker's triage status, detached from the umbrella (`linear issue relation delete`); copy investigation into issue as one comment titled with origin (umbrella key, date): parent's lines, what run verified, what's open, outside links (support conversation, monitor id);
- Clean umbrella at end: rewrite description to final state (3-line TL;DR, six inbox tables and the `Rimandati` section with status emoji updated, delivered sub-issues with status, leftovers named as moved to triage, already covered, monitor issues proposed for resolve, PR that replaced another); replace progress comments with one final-state comment, delete stale ones only after content in final comment/issues;
- one worktree per sub-issue, branched off umbrella branch, each squashed into it; sub-PRs never run CI;
- checks to run at end, "to do after fix" list (customer replies).
Take recommended implementation mode (subagent-driven: one coder per sub-issue + reviewer each, or main agent), record in plan. Plan with >10 sub-issues says which to do first and which can wait.

## 7. Stop and report
**Completion gate first:** run the checks of `references/triage-inbox-execution.md`, "Completion gate" (comment per row, no placeholder comment, evidence and fix-ready brief per item); fix what fails, then report.
**Write only to the tracker issues this run created/edits (umbrella, comments, sub-issues).** Every other system read-only: no resolve/ignore/assign/note in error monitor, no support-inbox reply/note, no PR comment, no repo write. Log-only/already-fixed/vendor-transient item gets proposed outcome in umbrella comment/table; person resolves it. Do not implement. Do not open worktree/branch/PR: plan only describes them. Do not reply to customers. Implementation starts only from new instruction naming umbrella issue.

## Chat output
Short summary with emoji, result first: 🧾 umbrella issue link, 🔎 items investigated, 🧩 groups/sub-issue keys, ✅ rows proposed for resolve (none written), 🔥 top ranking, ⚠️ unverified, 🗺️ plan + implementation mode. Then ⚖️ the "Decisions for you" artifact link (one decision box per decision, built as `references/triage-inbox-execution.md` says; the decisions are not repeated in chat beyond their count and titles) and 🚫 "not collected" or `blocked: <blocker>` rows with the reason (never "not investigated"), then a ready-to-paste prompt for a new session naming the umbrella key (read plan, comments and sub-issues first, implementation mode, repo rules: draft PR only, done gate, no re-investigation). No ask-user: the report is the last message.
