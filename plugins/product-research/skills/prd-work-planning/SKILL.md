---
name: prd-work-planning
description: "Use when mapping a PRD page to tracker work: milestones, macro issues, sub-issues, triage, due dates, and keeping the tracker in step with a new page version."
user-invocable: false
capabilities:
  inputs:
  outputs:
    - name: issue
      type: string
      description: Created or updated issue reference
  preconditions:
    - skill: issue-tracker-creating
      reason: References issue-tracker-creating in skill body
    - skill: tracker
      reason: Requires tracker dependency port
  effects:
    - asks_user: true
      writes_outside: true
  eval:
    pass_criteria:
      - Skill completes without error
      - Output matches expected format
    timeout: 60
---


# PRD work planning

Asked to do the whole job (not loaded only for its rules): run `../../workflows/use-case-prd-to-tracker-work.yml` (from this skill's folder) in `depends_on` order; a step naming this skill means these rules.

The **PRD page** built by `use-case-run-idea-to-prd` is the source of truth; the tracker mirrors it. This skill owns everything in the tracker and nothing on the page: it **reads** the page and its decisions, never edits them. A product question found here goes back to `use-case-run-idea-to-prd`, not into an issue.

Product work, done by the main session (not coders). Issue text in the repo's `Issue language` (else English); this skill in English. The tool is the repo's `Tracker` key; tracker-specific calls and traps (read them before editing issues) are in the `tracker` dependency's adapter. Whatever the `Tracker` is, load `issue-tracker-creating` before creating or editing any issue (two parts, in `Issue language`, file → change → risk table).

## 0. Find the state

1. **Locate the feature**: the page link or the tracker project from the argument; otherwise ask once (ask-user). The page link is in the project resources; the project is in the page's info block.
2. **Read**, in parallel: the page (Artifact `read`) and its decisions (`ArtifactData` `list` on `decisions`), the project, its milestones and its issues through the `tracker` dependency (list-projects, list-issues filtered by project; fields `parentId`, `projectMilestone`, `dueDate`, `status`; the adapter names the milestone call).
3. Say in one line which stages run: 1 runs when the project has no milestones or the page changed the plan; 2–5 run when the page version is newer than the one the project description cites.

## Confirm the changes
Whenever stages 2–5 run: first read everything they need (triage included) and list every tracker change (new issues, edited issues, due dates, comments, project edits), then ask once via ask-user. Stage 1 keeps its own confirm. Nothing of stages 2–5 is written before the yes; a change not on the list needs a new ask.

## 1. Propose the milestones, confirm, then create
Read `references/milestones.md` before working on this topic.

## 2. Macro issues and sub-issues

- **Macro issue per milestone** (stage 1 creates it; here update it, or create one only where it is missing): TL;DR with the milestone, its gate and what comes before and after; sub-issue table listing every direct child (issue, what, due); what needs a decision; verification for the milestone; the agent part lists the milestone order and the decisions the children implement. Write issue IDs as plain `<KEY>-…` text in a full rewrite; the tracker may store them as tags, so patches on rows that contain IDs fail or garble the table.
- **A new requirement** becomes a child of the macro of the milestone it belongs to, never a child of another child.
- **Sub-issues** split by package (backend, frontend), each with its due date. Work due before launch gets its own small sub-issue.
- **A new decision from the page** changes issues: update the affected rows with a patch, or comment in two parts on issues someone is working on.

## 3. Triage

Every project issue against the current page version: needs an update (comment in two parts), due date unrealistic (propose, then set), human-only status wrong (tell the user, never change it), no change.

## 4. Project

Description starts with a "current PRD" line (link and version), a table of what changed, the milestone table with macro issues; summary updated; page link in resources.

## 5. Build handoff

Implementation leaves this skill: the orchestrator sizes each sub-issue (tier S, M, L) and routes it to coders, milestone by milestone. UI work goes through the repo's UI decision skills; tracking through the repo's tracking guidelines; release through the repo's ship and promotion skills.

## Outside step
Dispatched by the orchestrator: read the `Outside data` of your brief and list every change you want in the `tracker` dependency under `Outside requests` in your report (port, operation, target, content, reason); do not call the port yourself. Run directly by the person in the main session: call the `tracker` dependency as below.

## Tool permissions
Tracker tool permissions come from the `tracker` dependency's adapter: read-only calls are pre-approved there, and every call that creates or changes an issue or comment always prompts.
