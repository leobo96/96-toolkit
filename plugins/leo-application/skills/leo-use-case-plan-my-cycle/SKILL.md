---
name: leo-use-case-plan-my-cycle
description: Use when asked to list my Todo and In Progress issues in the current cycle and plan them. Tests and CI first, every issue its own row, decisions that unblock them listed. Returns an HTML page (Plan and Decisions tabs) in the repo's design style; stops for approval. Never implements; implementing an approved plan uses one umbrella PR per day.
argument-hint: "[--team KEY] [--cycle active|next] [--publish]"
allowed-tools: ''
user-invocable: false
capabilities:
  inputs:
    - name: --team
      type: string
      required: false
      description: Limit to one team key; default every team with cycles
    - name: --cycle
      type: string
      required: false
      description: active (default) or next
    - name: --publish
      type: string
      required: false
      description: Also publish the HTML plan as a Claude artifact; default keeps it local
  outputs:
    - name: plan
      type: string
      description: HTML plan file (local path, plus the artifact link with --publish), presented for approval
  preconditions:
    - skill: tracker
      reason: Requires tracker dependency port (the `linear` CLI)
    - skill: artifact-publishing
      reason: Only with --publish; the plan page is otherwise kept local
  effects:
    - writes_file: true
      paths:
        - <Plans folder>/plan-my-cycle-<date>.html
      reason: Keeps the HTML plan locally; the only file the use case writes
    - asks_user: true
      writes_outside: false
  eval:
    pass_criteria:
      - Lists every Todo and In Progress issue of the cycle across all teams
      - Every fetched issue has its own row, none grouped or left out
      - Writes the page in the user's language (plan lang set, no mixed languages), starting from assets/plan.template.json
      - Returns an HTML page with a Plan tab and a Decisions tab in the repo's design style, local by default and published only with --publish
      - Ends on a plan awaiting approval, with no repo file edited and no tracker write
    timeout: 120
---

# Plan my cycle

Lists the open issues assigned to me in the current cycle and proposes a plan to complete them. The goal is the **plan**. Implementation starts only in a second moment, after the user approves it.

## 1. Fetch (read-only)

Run `scripts/cycle_issues.py` (next to this file). It uses the `linear` CLI, finds every team with cycles enabled (a cycle belongs to a team, so one team's query misses the others), and returns Todo and In Progress issues assigned to me in the active cycle, In Progress first, then by priority.

- `--json` for structured rows, `--team KEY` to narrow, `--cycle next` for the next cycle.
- State the count per team and per state. A team that failed is "not collected: <why>", never a silent gap.
- Never answer from a single team's list: the first run of this use case showed 6 issues in `DEV` and 48 more in other teams.

## 2. Read the open issues

Read each issue (`linear issue view <KEY>`, plus comments when the description points to them). Parallel read-only subagents only when there are more than about 10. Note per issue: what is done, what is left, the blocker, whether it needs a decision from someone else or a calendar date, and whether it overlaps another issue.

## 3. Group and size

Classify every issue first: **test and CI** (red or flaky specs, quarantines, missing coverage, test-suite quality, CI checks, lint and enforcement rules) or **other** (bugs, Sentry follow-ups, product, UI). Test and CI work is planned first, ahead of everything else, whatever its priority label.

Inside each class, group issues sharing one root cause or one file area (for example the flaky-test group, or two issues on the same Sentry group), so one change closes several. Size each group S, M or L and mark: needs a decision (named owner), waits on a date, blocked, large enough for the next cycle.

## 4. Propose the plan

Fit the work to the days left in the cycle (`linear cycle list --team <KEY>` gives the end date). The plan names, in order:

1. what to do now, with the order and why. **Order: test and CI work first** (suites red now, then flaky specs to reproduce and fix, then suite quality and CI enforcement), then bugs and Sentry follow-ups, then product and UI. Within a class: urgent and revenue or user impact first, then the cheapest closures. Bugs and product get only a small slot, the cheap parts, until the test and CI work is planned;
2. what moves to the next cycle, with the reason;
3. what is blocked or needs a decision, and who decides;
4. for each item: the next concrete step, its test layer, and the PR shape (test-only draft, fix, data step);
5. risks and anything unverified.

**Every fetched issue is planned individually.** One row per issue key, each in exactly one section with its own next step. Never a lumped line ("about 20 issues … and others", "the rest go to the next cycle"): an issue moved to the next cycle, blocked or waiting on a decision still gets its row, with the reason. The renderer refuses a plan that leaves an issue out, repeats one or names one that was not fetched.

**Decisions.** Collect every choice the user must make to unblock an issue (an approval, a scope call, who does what, a product or UI question) and write each as a decision card: the question, why it blocks, the issues it unblocks (keys), two to four options, the recommended one marked. One decision may unblock several issues; mark the unblocked rows with the decision id. A product decision (copy, offer, behaviour the customer sees) is never decided by the agent: it is a card with options and a recommendation for the owner to answer. Decisions about engineering and tooling get a recommendation too, and the user still answers.

Plan only describes worktrees, branches and PRs. It opens none.

## 5. Return the plan as an HTML artifact

The deliverable is one self-contained HTML page with two tabs, **Plan** (every issue, in sections) and **Decisions** (the cards), not chat text.

1. Save the fetched issues: `scripts/cycle_issues.py --json > issues.json`. It is the source of truth for the coverage check.
2. **Follow the host repo's design document.** Look up the `Design system doc` vocabulary key (default `DESIGN.md` at the repo root). Run `scripts/design_theme.py <doc> > theme.json`: it reads the token front matter and, when present, the dark-theme table, and names any role it could not read. Then read the document's rules for internal pages published as artifacts (in Plannix: the "Documents" section) and follow what a script cannot express: layout, type roles, tags, tables, callouts, print. Never invent colours, radii or sizes the document does not define. With no design document, the renderer's neutral default is used and the report says so.
3. **Language.** The page and the plan text are written in the user's language: the `Copy language` or `Issue language` repo-vocabulary key when set, else the language the user writes in (Italian for Plannix). Set `"lang"` in the plan JSON (or pass `--lang it|en`): the page's own labels (tabs, table headers, buttons, legend, states, priorities) come from the renderer's `STRINGS`, and everything else is written by you in that language. Add a language to `STRINGS` in the renderer when it is missing, never mix two languages on one page.
4. **Start from the template** `assets/plan.template.json` (Italian placeholders; every field the renderer reads, in the order the page shows them). Copy it, replace every `<…>` placeholder, delete what does not apply. Write the plan as JSON (shape in the docstring of `scripts/render_plan_html.py`): summary, sections of rows (`id`, `size`, `next`, optional `decision`; title, link, state and priority are filled from `issues.json`), `decisions`, the unverified list and the approval question.
5. Render: `scripts/render_plan_html.py plan.json <Plans folder>/plan-my-cycle-<date>.html --theme theme.json --issues issues.json [--lang it]`. A refusal lists the missing, duplicate, unknown or step-less rows: fix the plan, never bypass the check. The `Plans folder` repo-vocabulary key names the folder (gitignored, never committed); with no key, use the session scratchpad.
6. **Local (default):** report the file path. Publishing is not done unless asked.
7. **With `--publish`, or when the user asks:** hand the file to the `artifact-publishing` dependency (`leo-adapters-claude-artifact`): find an earlier plan for the same cycle by title and update it (a new version, same link), else publish new. It is private to the owner; sharing is the person's decision. Report the artifact link and keep the local file.
8. Look at the page once in a browser when one is available (both tabs, light layout) before reporting it; a layout fault found there is fixed in the renderer, not worked around in one plan.

## 6. Stop for approval

**Read-only on the repo and the tracker.** The one file written is the plan page. No repo file edit, no branch, no worktree, no PR, no tracker write (no status or cycle change), no comment. Present the plan (path, and the artifact link when published), then ask the user (ask-user, recommended option first) to approve it, change the scope or reorder it. Implementation starts only from the user's approval of the plan, one item at a time under the repo's own rules.

## 7. Implementing an approved plan: one umbrella PR per day

When the user asks to implement a plan (or a day of it), each plan day gets its own **umbrella PR**, a draft against the repo's base branch from a branch named for the cycle and day (for example `cycle-135/day-1`). Open it before the first item of the day, with the day's issues as a checklist in the body.

- Starting day N: create (or reuse) that day's umbrella branch and draft PR; never put a day's work on another day's umbrella.
- Every item of the day is a sub-PR into the day's umbrella branch, following the repo's umbrella and sub-PR rules (sub-PRs merge into the umbrella; the umbrella PR keeps the ready and merge gate).
- Items already in an open PR (a quarantine draft, for instance) are retargeted to the day's umbrella or listed in its body, not duplicated.
- The umbrella body is kept current: issue, sub-PR, status. Close the day by reporting it against the plan's row for that day.

## Chat output

Result first: 🌐 the plan page (local path, and the artifact link when published), 📋 how many issues across how many teams (Todo vs In Progress, and how many are test and CI), 🔥 what to do now (test and CI first), ➡️ what moves to the next cycle, ⛔ blocked or needing a decision, ⚠️ unverified, then one approval question.
