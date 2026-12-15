---
name: leo-decision-artifact
description: Use when the user's decisions from a triage, audit or plan are collected on an artifact page (a decision sheet with options and notes), when asked to build, update or check one, or when told to "check the decision artifact" before acting.
argument-hint: "Artifact link or slug, or the decisions to put on a new sheet"
capabilities:
  inputs:
    - name: Artifact
      type: string
      required: false
      description: Artifact link
    - name: slug
      type: string
      required: false
      description: slug
    - name: the
      type: string
      required: false
      description: the decisions to put on a new sheet
  outputs:
    - name: result
      type: string
      description: Result of the skill execution
  preconditions:
  effects:
    - writes_file: true
      paths:
        - <skill-specific>
      reason: Skill description indicates writing or creating content
    - asks_user: true
      writes_outside: false
  eval:
    pass_criteria:
      - Skill completes without error
      - Output matches expected format
    timeout: 60
---


# Decision artifact

A decision artifact is one private page that holds the decisions waiting on the user, one card each, with the answers stored in the page itself. This skill owns what goes on a card, how answers are stored and how a session reads them. The page and call mechanics are in `references/artifact-mechanics.md`.

## Rules
- **One card per decision.** Each card has an id (`D1`, `D2`...), a title, the source (issue key or conversation id) with a link, two or three sentences of context, the proposal, the owner when someone else must vote, and 2 to 4 options. The recommended option is preselected and tagged, each option carries one line on why.
- **Every card has a free note field.** The user's wording is data the session must read, not decoration.
- **Answers are stored in the page, never only copied.** Declare the artifact database before publishing the code that uses it; one document per decision at `answers/<id>` with `choice`, `note` and `at`. Save on change, never on load, never seed starter data. A card with no stored document is undecided: the preselected default is a proposal, never an answer.
- **A copy button stays** for pasting answers into another session. It is the fallback, not the way answers travel.
- **"Check the decision artifact" means read the stored answers first**, from the database (not the page text, which only shows defaults), then act on them. Report each decision as answered, undecided or stale. Never ask the user to paste what is already stored.
- **Compare before acting.** A stored answer, the sheet's recommendation and the latest note on the tracker issue can disagree. Name every conflict in one line each and ask the user which stands; the later user decision wins, never the sheet's default.
- **Keep the sheet true.** When the facts behind a card change (a fix already shipped, a cause disproved), edit that card, say what changed on it, and keep the stored answers and ids. Never reuse an id for another decision.
- **Link it from the tracker umbrella issue** next to the decisions list, and update the card status there when a decision is answered.
- **Layout: mimic the PRD artifact's decisions tab** (`PRD Regala Roadmap Natale 2026`, slug `2da0c55d-4dfb-4e9a-a9d2-722e1cf7c7ac`; read it before building or restyling and keep a durable copy of its CSS and card script). A masthead (eyebrow, title, subtitle); a sticky top bar with the tabs «Decisioni» (open-count badge) and «Registro» (the long notes of what was implemented), routed by hash; inside «Decisioni», sub-tabs «Da decidere» and «Decise» with counts, a status line for the database and an empty state per tab. A card shows the id in mono, the title, a pill (`Da decidere` / `Decisa`), the context, a radio per option (title, recommended mark, one line, optional preview), the note field, «Salva decisione», «Riapri» and a line «Decisa il 15 dic, 18:02». Light and dark palette from the reference.
- **Build the cards once**, then update pill, visibility and saved text on each snapshot; rebuilding on every keystroke loses focus and typed text. Keep the document schema of the sheet when restyling an existing one (`choice`, `note`, `at`), so stored answers still load; «Riapri» writes `reopened: true` instead of deleting, and a card is decided when it has a `choice` and `reopened` is not true.
- **Private, small, plain.** The page stays owner-only until the user shares it. Ids and keys only: no customer names, no emails, no secrets, no raw customer data.
- **Write the card text in the repo's `Copy language`**, falling back to the user's language. Skill files stay English.
- **Publish and edit without asking** (an artifact starts private); sharing is the user's, from the page's menu.

## Steps
1. Call the artifact `guide` with intent `other`; read `describe_capabilities` for the database.
2. New sheet: build from the cards above, publish, then declare the database; existing sheet: read the page, declare the database first, then edit. Keep ids and keys so stored answers still load.
3. Reading: list `answers`, join with the cards, report the table (id, answer, note, status) and the conflicts, then continue the work the answers unblock.

## Report
The sheet link, the table of answers, the conflicts, then one ask-user for the next decision or step.

## Deeper references
- `references/artifact-mechanics.md`: database shape, page code, rules and the tools that read it.
- `references/decision-sheet-layout.md`: the page structure, tokens, card anatomy and data rules to mimic from the PRD artifact.
