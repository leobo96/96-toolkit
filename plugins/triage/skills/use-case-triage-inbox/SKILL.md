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
Every read/write goes through a CLI when one covers it; MCP tool is fallback only. Linear through `linear`, support inbox through `intercom`, CI/PRs through `gh`, AWS through `aws`, error monitor through `sentry-cli` or API. Check the CLI is installed before falling back to MCP.

## Autonomous run (no interruption)
Unattended, trigger to report: no ask-user, no wait, never ends on a question. Every "ask" or "stop and ask" below becomes a decision box in the "Decisions for you" artifact (proposal in the item's comment, the judgment write left undone), and a source that fails is "not collected: <why>" while the run goes on. Detailed rules: `references/triage-inbox-execution.md`, "Autonomous run" and "Run to completion: detailed rules".

## 1. Collect (read-only, no ask)
Pull the four inboxes in parallel and **completely**: every page of every source (Intercom is paginated and slow: `scripts/intercom_pull.py` does the pull, the completeness check and the section split, see `references/`), never a first page or a sample; a source that cannot be pulled whole is "not collected: <why>", not a partial table. Then hand off per row: failing CI to the CI-failure fixing skill; error monitoring to `use-case-prod-error-triage` and `use-case-nonprod-error-triage`; support tickets to `use-case-write-support-articles` when recurring, else a bug row; the Linear inbox is read directly with the `linear` CLI, its PR rows go to `use-case-triage-pr-comments`. Pull mechanics: `references/triage-inbox-execution.md`, "Pulls". Zero items anywhere: report it, create nothing, stop.

## 2. Open the umbrella issue (first write)
Load `tracker` dependency, follow its issue-authoring rules. Create umbrella issue (current cycle, urgent, assigned to me: see step 5) titled for outcome and date ("Triage inbox <name> <date>"). TL;DR of exactly 3 lines at top: what is broken and who is hit; what the run did; what needs a person. One section per inbox (CI, Sentry, Intercom bugs/questions, Intercom feature requests, Intercom provider pending, Intercom replies to send, Linear inbox), each a collapsible block closed by default (`+++ heading` … `+++`) holding one table: status emoji, Original issue, Indagine, Linear issue. Status emojis, `Rimandati` and link rules: `references/triage-inbox-execution.md`, "Umbrella shape". Every source id (Intercom conversation, Sentry permalink, run, PR) in an `Original issue` cell is a link, all ids when a row lists several; a script counts the unlinked rows in the saved description before the report and the count must be 0. Umbrella shape: `references/triage-inbox-execution.md`, "Umbrella shape".

## 3. Investigate every item, one comment each
Never stop after the top item. **Investigate deep enough that the person never decides whether to investigate more: the only decision left on a bug is fix now or fix later.** An item is investigated when its comment names the event, code or records read and ends in a verified cause (or `unclear` with every check run, the reproduction attempted and the exact missing input) plus a fix-ready brief: files, test layer, size tier (S, M or L), risk, and what happens if it waits (users hit, recurrence). A comment that only restates the list line ("Non indagato", "da indagare") is not an investigation, and the run does not report "completed" while one exists: see `references/triage-inbox-execution.md`, "Completion gate" and "Depth and the fix-now decision". Items independent, investigate in parallel with read-only subagents, one brief per item. Run root-cause checks to the end: reference data, customer's own records, history, logs, day's commits, staging reproduction, recompute of moving numbers — all read-only, no asking. Leave one comment on umbrella per item: source/id, evidence, root cause with file:line or "unclear" naming each check run with result, class, impact, proposed outcome. Classes and outcomes: `references/triage-inbox-execution.md`, "Classes and outcomes". Root-cause checks: `references/triage-inbox-execution.md`, "Root-cause checks" and "Investigation".

## 4. Rank
After every item has its comment, rank them in one table in umbrella's agent block: inbox, item, evidence, impact, class, outcome. Order: prod user/revenue impact, then CI red on base/release branch, then customer-reported, then non-prod errors.

## 5. Group and spec
Group items sharing root cause across sources: same title with different ids is one group, "same root cause" only after comparing stack traces. For each group whose outcome is fix/quarantine/defer, create a spec issue related to the umbrella (never a child: no `--parent`; link it with `linear issue relation add <SPEC> related <UMBRELLA>`) so implementer needs no re-investigation. Propose-resolve, answer-customer, already-fixed get no sub-issue, listed in plan. Issue tree: `references/triage-inbox-execution.md`, "Issue tree".

## 6. Global plan
When every group spec'd, write plan in umbrella's agent block replacing draft: fix order, dependencies, what runs parallel, rows needing prod go/schema step, build mechanics:
- one umbrella PR into Base branch, opened as draft;
- **exactly one PR per triage run, and it is the umbrella PR.** Every fix goes into it as a commit: Sentry noise filters, a lint rule, a follow-up to an older PR, a skill edit. Never a second or third PR, even when the change is unrelated in area or the user's wording sounds like "separate". Before opening any PR run `gh pr list --head <umbrella branch>` and `gh pr list --search "<umbrella key>"`: if the umbrella PR exists, commit to its branch. A change that truly cannot ship with the rest (a different base branch, a prod-only step) is named in the plan with the reason and asked as a decision box, never opened on its own. Before the final report, count the open PRs that name the umbrella key: the count must be 1;
- every follow-up goes into same umbrella PR, never second PR, never left undone;
- Leftovers leave umbrella: issue umbrella PR didn't fix (cause unverified, no code change, data case, decision pending) moved to tracker's triage status, detached from the umbrella (`linear issue relation delete`); copy investigation into issue as one comment titled with origin (umbrella key, date): parent's lines, what run verified, what's open, outside links (support conversation, monitor id);
- Clean umbrella at end: rewrite it to its final state, as `references/triage-inbox-execution.md`, "Clean umbrella at end", says;
- one worktree per sub-issue, branched off umbrella branch, each squashed into it; sub-PRs never run CI;
- checks to run at end, "to do after fix" list (customer replies).
Take recommended implementation mode (subagent-driven: one coder per sub-issue + reviewer each, or main agent), record in plan. A plan with over 10 sub-issues says which go first.

## 7. Stop and report
**Completion gate first:** run the checks of `references/triage-inbox-execution.md`, "Completion gate" (comment per row, no placeholder comment, evidence and fix-ready brief per item); fix what fails, then report.
**Write only to the tracker issues this run created/edits (umbrella, comments, sub-issues).** Every other system read-only: no resolve/ignore/assign/note in error monitor, no support-inbox reply/note, no PR comment, no repo write. Log-only/already-fixed/vendor-transient item gets proposed outcome in umbrella comment/table; person resolves it. Do not implement. Do not open worktree/branch/PR: plan only describes them. Do not reply to customers. Implementation starts only from new instruction naming umbrella issue.

## After the run
Intercom replies: for every Intercom ticket the customer is waiting on (read `waiting_since` and who wrote the last customer-visible part with the support-inbox CLI; an admin note is not a reply), the run writes the draft reply as one tracker comment on the umbrella (customer-facing language, status only: never "done" for unshipped work, no dates, no names, no personal data; the person sends it, the run never replies in the inbox). Bugs/questions and feature requests each get one comment holding all their drafts, every draft headed by the conversation id. The row is marked done (the work the run owns is finished) and moves to its own section, **Intercom, replies to send**, each row linking its draft; the other Intercom sections keep only tickets with nothing to send (already answered, internal, closed by status, waiting on the provider). A draft is checked against the conversation's last message before sending. Sentry rows: an item the person resolves in error monitoring as "resolved in next release" (its fix or filter is merged and waits for the deploy) counts as completed: mark its row done and close its tracker issue. A row whose item still needs a manual step (a data fix, a decision) stays open. One PR only: a run that ended with several PRs for one umbrella (17/12 run: umbrella, Sentry filters, NumberText follow-up) merges them into the umbrella branch and closes the extras with a pointer comment. Replies, row and item counts, owners of open rows, stale decision sheets: `references/triage-inbox-execution.md`, "After the run".
