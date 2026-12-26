---
name: use-case-product-discovery
description: "Use when a feature request, customer asks or a \"should we redesign this?\" question needs product discovery before any spec, design or issue. Runs the use-case-product-discovery workflow."
argument-hint: "<the request, a thread link or a feature name> [sources...]"
user-invocable: false
capabilities:
  inputs:
    - name: request
      type: string
      required: true
      description: The request, discussion link or feature that started the discovery
    - name: sources
      type: string
      required: false
      description: Links to maps, drafts, questionnaires, issues or data already collected
    - name: report
      type: string
      required: false
      description: Provisional report to update, when resuming an earlier discovery
    - name: questionnaire
      type: string
      required: false
      description: Its questionnaire, or the answers pasted as text
  outputs:
    - name: questionnaire
      type: string
      description: Link to the user questionnaire artifact, when there are gaps users can answer
    - name: report
      type: string
      description: Link to the presentation artifact with the discovery report, or the short answer when the discovery stops early
    - name: resume
      type: string
      description: Answer target, closing date and the links needed to resume
  preconditions:
    - skill: product-discovering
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
      - Every claim in the report has a source or is labelled an assumption
      - Each source is marked read, sampled or not read; the tracker is always read in full
      - Every user question names the decision its answer changes
      - Past phase 3, the report is published as a presentation artifact, provisional until final
      - Every skipped phase is named with its reason
    timeout: 3600
---

Asked to do this task itself (not loaded only for its rules): run `../../workflows/use-case-product-discovery.yml` (from this skill's folder) in `depends_on` order.

# Product discovery

The rules live in the `product-discovering` skill: load it, pass it the argument this skill was given, and follow it. The rules skill wins when a workflow step disagrees with it. This skill only runs the job.
