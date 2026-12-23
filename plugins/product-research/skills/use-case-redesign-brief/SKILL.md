---
name: use-case-redesign-brief
description: Use when the redesign of an existing feature is already decided and the UI designer needs the starting report - every user request, every UX friction and the constraints. Not for deciding whether to build, nor for a brief written from an approved PRD (use-case-write-design-brief).
argument-hint: "<the feature> [sources...]"
user-invocable: false
capabilities:
  inputs:
    - name: feature
      type: string
      required: true
      description: The existing feature to redesign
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
    - skill: feature-evidence
      reason: Requests, evidence grades and today's limits
    - skill: ux-audit
      reason: Screens, states and frictions
    - skill: slide-deck
      reason: Builds the brief deck
    - skill: slide-design
      reason: Rules for how the brief deck reads
  effects:
    - asks_user: true
      writes_outside: true
  eval:
    pass_criteria:
      - Every request has a traceability row with its friction, or why it has none, and its scope
      - The brief states problems and constraints and proposes no design
      - The brief is published as a presentation artifact
    timeout: 3600
---

# use-case-redesign-brief: what the new design must solve and respect

The reader is the UI designer and the report is where their work starts. It
answers **what is wrong today and what the new design must satisfy**, not
whether to build: that is a product discovery.

Written in the repo's `Copy language` (else the language of the request).

## Phases

| # | Phase | Output | Gate |
|---|---|---|---|
| 1 | Evidence | Ledger, through the `feature-evidence` dependency | Unread sources are listed |
| 2 | UX audit | Screens and frictions, through the `ux-audit` dependency | Every state captured or listed as missing |
| 3 | Trace | Request x friction table (`references/traceability.md`) | No request is left without a row |
| 4 | Scope and constraints | In, out and undecided; constraints from limits, the design system document and legal rules | The product owner answered the undecided ones, or they are listed open |
| 5 | Brief | Deck per `references/brief-structure.md` | Lint and independent review passed |

A constraint source you did not find or read is listed as "not checked".

Reuse an earlier discovery report when one exists: take its decisions and
evidence, and check that they are still true.

Ask the product owner only about scope and about whether a constraint can
be revisited, with ask-user. An unanswered question ships as an open
question.

Build the deck through the `slide-deck` dependency and load the
`slide-design` dependency before planning the outline.

## Rationalization prevention

| Excuse | Reality |
|---|---|
| "A sketch would help the designer" | It anchors the design. State the problem and the constraint. |
| "The discovery deck is enough" | It argues a decision. It has no screen-by-screen frictions and no traceability. |
| "This request is the same as that one, drop it" | Merge it into the same friction and keep its row. |
