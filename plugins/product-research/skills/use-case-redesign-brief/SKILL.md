---
name: use-case-redesign-brief
description: Use when the redesign of an existing feature is already decided and the UI designer needs the starting report - every user request, every UX friction, the constraints and, when a PRD is approved, what it requires. Not for deciding whether to build, and not for writing or changing the PRD.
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
      - The brief states problems and constraints; its author proposes no design
      - With a PRD, every requirement is traced and its screen list is on the main slides
      - The brief is published as a presentation artifact
    timeout: 3600
---

Asked to do this task itself (not loaded only for its rules): run `../../workflows/use-case-redesign-brief.yml` (from this skill's folder) in `depends_on` order. These rules govern its steps and win on a conflict; a step naming this skill means these rules, so do not load it again.

# use-case-redesign-brief: what the new design must solve and respect

The reader is the UI designer and the report is where their work starts. It
answers **what is wrong today and what the new design must satisfy**, not
whether to build: that is a product discovery.

An approved PRD does not replace the audit: the deck still starts from the
screens as they are today.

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

## With an approved PRD

- Read the page, its saved decisions, notes and comments, and every source it
  links: they can differ from the page text. The PRD is never edited.
  Approval is what the person says; a page that still reads "draft" is
  reported.
- Scope and decisions come from it (phase 4). Ask only about gaps,
  contradictions and states with no behaviour (empty, error, waiting, too
  little data, one or many).
- Trace every requirement per `references/traceability.md`. Never invent an
  id, a release or a screen's rule.
- The deck carries the PRD's screen list and, when a drawing exists, what to
  reuse, change or add from it (`references/brief-structure.md`). Open the
  drawing screen by screen, never judge it by its titles. It is a proposal,
  never evidence of today's app.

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
| "The PRD already says what to build" | It says nothing about where today's screens fail. Run the audit. |
| "The discovery deck is enough" | It argues a decision. It has no screen-by-screen frictions and no traceability. |
| "This request is the same as that one, drop it" | Merge it into the same friction and keep its row. |
