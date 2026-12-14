---
name: leo-repo-prod-ops-triage-inbox
description: Use when asked to triage CI, error monitoring, support inbox and Linear inbox together. Opens tracker umbrella issue with 3-line TL;DR plus one table per inbox, root-causes every item, specs rest as sub-issues, then stops. Never implements.
argument-hint: "[--since 7d]"
allowed-tools: ''
user-invocable: false
---

# Triage inbox

Dispatcher over four inboxes (support shows as bugs/questions and feature requests), always in order: **CI**, **error monitoring** (Sentry), **support inbox** (Intercom), the person's own **Linear inbox** (every notification except requests for their review, via `linear` CLI). Opens an umbrella issue, documents every item, ranks and groups into spec sub-issues, then stops. Never implements: no worktree, no code edit, no branch, no PR.

Values: repo vocabulary keys `Error monitoring`, `Support inbox`, `Tracker`, `Tracker key`, `Base branch`, `Release branch`, `Issue language`. Commands in `references/triage-inbox-execution.md`.

## CLI first
Every read/write goes through a CLI when one covers it; MCP tool is fallback only. Linear through `linear`, support inbox through `intercom`, CI/PRs through `gh`, AWS through `aws`, error monitor through `sentry-cli` or API. Check CLI is installed before using MCP; fall back only when no CLI covers it.

## Run to completion
One run covers every step for every item of every source, ending with one closing ask-user. Do not stop or ask between steps. Before the report: every item has a verified cause or "unclear"; every support item read in full; every log-only/fixed/transient item has its outcome in its comment (never resolved in the monitor); every deferred item has a created/linked issue under the umbrella. Customer replies, prod apply, legal/cancellation signal, write outside tracker issues, or anything reaching release branch: stop and ask.

## 1. Collect (read-only, no ask)
Pull the four inboxes in parallel, then hand off per row: failing CI to the CI-failure fixing skill; error monitoring to `leo-repo-prod-ops-prod-error-triage` and `leo-repo-prod-ops-nonprod-error-triage`; support tickets to `leo-repo-prod-ops-write-support-articles` when recurring, else a bug row; the Linear inbox is read directly with the `linear` CLI, its PR rows go to `leo-repo-prod-ops-triage-pr-comments`. See `references/triage-inbox-execution.md`. Zero items across all inboxes: report that, create nothing, stop.

## 2. Open the umbrella issue (first write)
Load `tracker` dependency, follow its issue-authoring rules. Create umbrella issue titled for outcome and date ("Triage inbox <name> <date>"). TL;DR of exactly 3 lines at top: what is broken and who is hit; what the run did; what needs a person. One section per inbox (CI, Sentry, Intercom bugs/questions, Intercom feature requests, Linear inbox), each with one table: status emoji, Original issue, Indagine, Linear issue. Status emoji: ⬜ todo, 🔄 in progress, ✅ done, ⏸️ postponed. Original issue: source id link plus words on what it is. Indagine: link to per-item comment. Linear issue: tracker key as link, never bare key, or short reason when none.

## 3. Investigate every item, one comment each
Never stop after top item; never ask which is next. Items independent, investigate in parallel with read-only subagents, one brief per item. Run root-cause checks to the end: reference data, customer's own records, history, logs, day's commits, staging reproduction, recompute of moving numbers — all read-only, no asking. Open each issue's latest event and each support item in full: titles/search metadata are not a root cause. Hypothesis is not cause until check confirms it.

Leave one comment on umbrella per item: source/id, evidence, root cause with file:line or "unclear" naming each check run with result, class, impact, proposed outcome. Classes: regression, outdated, flaky, unclear, log-only, support-question. Outcomes: fix (names files + test layer), propose-resolve (log-only: proposal written, monitor not touched), quarantine (flaky), defer, answer customer, already fixed (names commit).
- Search metadata alone is "Unverified" and its class is a guess. Zero users plus an error-level log from our own code is `log-only`.
- Customer data: ticket ids only, no names, emails or message text.
- A comment is final evidence, not a note: someone reading only the umbrella must be able to act on it.

Review bodies are read in full: the non-blocking notes of an approval or comment are items too (listed with an outcome), not dropped as "approved, no ask".

## 4. Rank

After every item has its comment, rank them in one table in umbrella's agent block: inbox, item, evidence, impact, class, outcome. Order: prod user/revenue impact, then CI red on base/release branch, then customer-reported, then non-prod errors.

## 5. Group and spec

Group items sharing root cause across sources: same title with different ids is one group, "same root cause" only after comparing stack traces. For each group whose outcome is fix/quarantine/defer, create sub-issue of umbrella as spec so implementer needs no re-investigation. Propose-resolve, answer-customer, already-fixed get no sub-issue, listed in plan.

Visible part: problem (who hit, what they see), impact numbers, yes/no acceptance criteria. Agent block: every item id in group, root cause with file:line, emitting code and caller, evidence, fix approach, files to touch, test layer, risks/edge cases, prior fix if any, checks that prove it, "Next concrete steps" (at most four, each startable same day) when a check couldn't be completed. Priority from rank; team/project/assignee from umbrella; label for class. Never move issue to human-only status.

## 6. Global plan

When every group spec'd, write plan in umbrella's agent block replacing draft: fix order, dependencies, what runs parallel, rows needing prod go/schema step, build mechanics:
- one umbrella PR into Base branch, opened as draft;
- every follow-up goes into same umbrella PR, never second PR, never left undone;
- Leftovers leave umbrella: issue umbrella PR didn't fix (cause unverified, no code change, data case, decision pending) moved to tracker's triage status, detached from parent (`--clear-parent`); copy investigation into issue as one comment titled with origin (umbrella key, date): parent's lines, what run verified, what's open, outside links (support conversation, monitor id);
- Clean umbrella at end: rewrite description to final state (3-line TL;DR, five inbox tables with status emoji updated, delivered sub-issues with status, leftovers named as moved to triage, already covered, monitor issues proposed for resolve, PR that replaced another); replace progress comments with one final-state comment, delete stale ones only after content in final comment/issues;
- one worktree per sub-issue, branched off umbrella branch, each squashed into it; sub-PRs never run CI;
- checks to run at end, "to do after fix" list (customer replies).

Take recommended implementation mode (subagent-driven: one coder per sub-issue + reviewer each, or main agent), record in plan. Plan with >10 sub-issues says which to do first and which can wait.

## 7. Stop and report

**Write only to the tracker issues this run created/edits (umbrella, comments, sub-issues).** Every other system read-only: no resolve/ignore/assign/note in error monitor, no support-inbox reply/note, no PR comment, no repo write. Log-only/already-fixed/vendor-transient item gets proposed outcome in umbrella comment/table; person resolves it. Do not implement. Do not open worktree/branch/PR: plan only describes them. Do not reply to customers. Implementation starts only from new instruction naming umbrella issue.

## Chat output

Short summary with emoji, result first: 🧾 umbrella issue link, 🔎 items investigated, 🧩 groups/sub-issue keys, ✅ rows proposed for resolve (none written), 🔥 top ranking, ⚠️ unverified, 🗺️ plan + implementation mode. One ask-user, recommended first: yes — prompt to paste in new session naming umbrella issue key, read plan/comments/sub-issues first, repeats implementation mode + repo rules (draft PR only, done gate), tells new session not to re-investigate; or no.
