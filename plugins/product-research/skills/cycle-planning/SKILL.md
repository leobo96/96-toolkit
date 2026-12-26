---
name: cycle-planning
description: Use when listing assigned cycle issues (Todo/In Progress, all teams) and proposing a ranked plan, optionally laid out by day of the week (--week). Ends with a Plan/Decisions HTML page for approval. Never implements; an approved plan is implemented with one umbrella PR per day.
argument-hint: "[--team KEY] [--cycle active|next] [--lang it|en] [--week] [--publish]"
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
    - name: --week
      type: string
      required: false
      description: Lay the plan out Monday to Friday, past days as done / should have been done (mechanics section 8)
    - name: --lang
      type: string
      required: false
      description: Language of the plan page, it or en; default the user's language
    - name: --publish
      type: string
      required: false
      description: "Also publish the plan: update the existing long-living plan artifact (\"Piano delle settimane\") when it exists, else create one; default keeps it local"
  outputs:
    - name: plan
      type: string
      description: HTML plan file (local path, plus the artifact link with --publish, the existing artifact's link when it was updated), presented for approval
  preconditions:
    - skill: tracker
      reason: Requires tracker dependency port (the `linear` CLI)
    - skill: artifact-publishing
      reason: Only with --publish; reuses the existing plan artifact before creating one; the plan page is otherwise kept local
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

Asked to do the whole job (not loaded only for its rules): run `../../workflows/use-case-plan-my-cycle.yml` (from this skill's folder) in `depends_on` order; a step naming this skill means these rules.

The full mechanics live in `references/mechanics.md`; when the user approves the plan and asks to implement it, section 7 there applies (one umbrella PR per plan day).
The lessons of the cycle-135 session (workflow, owner preferences-reading, decisions, traps) live in `references/lessons-cycle-135.md`: read them before the first plan.
