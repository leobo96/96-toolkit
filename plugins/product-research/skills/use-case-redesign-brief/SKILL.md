---
name: use-case-redesign-brief
description: "Use when a decided redesign needs its starting report for the designer. Not for deciding whether to build or for changing the PRD. Runs the use-case-redesign-brief workflow."
argument-hint: "<the feature> [PRD link] [sources...]"
user-invocable: false
capabilities:
  inputs:
    - name: feature
      type: string
      required: true
      description: The existing feature to redesign
    - name: prd
      type: string
      required: false
      description: Link or path of an approved PRD; scope and decisions come from it
    - name: sources
      type: string
      required: false
      description: Links to discovery reports, drafts, issues or data already collected
    - name: ledger
      type: string
      required: false
      description: Evidence already gathered; phase 1 is then done
    - name: inventory
      type: string
      required: false
      description: UX audit already done; phase 2 is then done
  outputs:
    - name: brief
      type: string
      description: Link to the presentation artifact with the redesign brief
  preconditions:
    - skill: redesign-briefing
      reason: Holds the rules for every step
    - skill: slide-deck
      reason: Builds the presentation
    - skill: slide-design
      reason: Deck design rules
  effects:
    - asks_user: true
      writes_outside: true
  eval:
    pass_criteria:
      - Every request has a traceability row with its friction, or why it has none, and its scope
      - The brief states problems and constraints; its author proposes no design
      - With a PRD, every requirement is traced and its screen list is on the main slides
      - The brief is published as a presentation artifact
    timeout: 3600
---

Asked to do this task itself (not loaded only for its rules): run `../../workflows/use-case-redesign-brief.yml` (from this skill's folder) in `depends_on` order.

# Redesign brief

The rules live in the `redesign-briefing` skill: load it, pass it the argument this skill was given, and follow it. The rules skill wins when a workflow step disagrees with it. This skill only runs the job.
