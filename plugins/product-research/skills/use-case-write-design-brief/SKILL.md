---
name: use-case-write-design-brief
description: Use when an approved PRD or requirements page must become the design brief the designer or prototype builder works from. Not for a redesign that starts from today's problems with no PRD (use-case-redesign-brief), and not for writing or changing the PRD.
argument-hint: "<PRD link or path> [sources...]"
user-invocable: false
capabilities:
  inputs:
    - name: prd
      type: string
      required: true
      description: Link or path of the approved PRD
    - name: sources
      type: string
      required: false
      description: Extra links, such as a discovery report or existing designs
  outputs:
    - name: brief
      type: string
      description: Link to the published design brief
  preconditions:
    - skill: artifact-publishing
      reason: Reads the PRD and publishes the brief
  effects:
    - asks_user: true
      writes_outside: true
  eval:
    pass_criteria:
      - Every requirement of the PRD has a row with its screen or state, release and status
      - The brief states what each screen must do and show, and proposes no layout or component
      - Unverified and undecided points are listed, none resolved by the writer
      - A fresh agent reviewed the draft before publishing
    timeout: 3600
---

Asked to do this task itself (not loaded only for its rules): run `../../workflows/use-case-write-design-brief.yml` (from this skill's folder) in `depends_on` order. These rules govern its steps and win on a conflict; a step naming this skill means these rules, so do not load it again.

# use-case-write-design-brief: from an approved PRD to the brief

The reader is the person who will design or prototype. The brief says **what
each screen must do and show, and what is still unknown**. The PRD stays the
source of truth: this skill reads it and never edits it.

Written in the repo's `Copy language` (else the language of the PRD).

## Steps and their gates

1. **Read.** The PRD through the `artifact-publishing` dependency, plus what the
   page HTML does not hold: saved decisions, notes and comments. Read every
   source it links. A source you could not read is listed as not read.
   Approval is what the person says; a page that still reads "draft" is
   reported, not edited.
2. **Trace.** One row per requirement: its id, the screen or state, the release,
   the status (decided, proposed, unverified). A requirement with no screen
   gets a row saying why. Never invent an id, a release or a screen's rule.
   Status and release are separate columns; a release the PRD gives by theme,
   not by requirement, is labelled deduced.
   An existing design is opened screen by screen, never judged by its titles:
   list what to reuse, what contradicts the PRD and what is missing.
3. **Gaps.** Look for requirements that need something from a later release,
   conflicting decisions, and states with no behaviour (empty, error, waiting,
   too little data, one or many). Ask through ask-user, recommended first, only
   what changes the brief. Unanswered ships as an open question.
4. **Brief** per `references/brief-structure.md`.
5. **Review.** A fresh agent gets the PRD, the decisions and the draft, and
   reports missing or changed requirements, invented facts and design
   proposals. Fix them.
6. **Publish** a document page through the `artifact-publishing` dependency,
   separate from the PRD. Report the link, who can see it, the open questions
   and the sources not read. Sharing it stays with the person.

## Rationalization prevention

| Excuse | Reality |
|---|---|
| "The PRD already lists the screens" | A list has no states, edge data or gaps. Trace every requirement. |
| "The gap is obvious, I will fill it" | That is a product decision. Ask, or list it open. |
| "A wireframe would help" | It anchors the design. State the job and the constraint. |
| "The page shows the decisions" | Saved answers and comments can differ from it. Read them. |
