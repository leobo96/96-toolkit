---
name: decision-artifact-creating
description: Use when a triage, audit or plan collects decisions on an artifact page (decisions tab, options, notes), when asked to build, update or check one, or told to "check the decision artifact".
argument-hint: "Artifact link or slug, or the decisions to put on a new sheet"
user-invocable: false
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

Asked to do the whole job (not loaded only for its rules): run `../../workflows/use-case-decision-artifact.yml` (from this skill's folder) in `depends_on` order; a step naming this skill means these rules.

A decision artifact is one private page that holds the decisions waiting on the user, one card each, with the answers stored in the page itself. This skill owns what goes on a card, how answers are stored and how a session reads them. The page and call mechanics are in `references/artifact-mechanics.md`.

## Rules
- **Start from the template, never from a blank page.** `references/plan-decisions-template.html` is the page: copy it, fill its data block (or ship `data.json` beside it), publish. Do not write new CSS, a new layout or a new card. This holds for every plan or decision page, a quick skeleton included. A change of look is made in the template first, then in the page.
- **One card per decision.** Each card has an id (`D1`, `D2`...), a title, the source (issue key or conversation id) with a link, two or three sentences of context, the proposal, the owner when someone else must vote, and 2 to 4 options. The recommended option is preselected and tagged, each option carries one line on why.
- **Every card ends with «Altro».** The person picks it to say what they want in the card's note. The template adds it, so never write it into a card's options and never recommend it. It is stored as `choice: "altro"` and cannot be saved with an empty note. Reading it: the note is the decision; if it is not clear enough to act on, ask. A sheet built before this rule gets it by taking the current template page.
- **Every UI change has its own UI decision, however small.** A label, one word of copy, spacing, an icon, a state or an error message counts. A card or plan item that changes anything a person sees gets a UI card before it is built; a product verdict (keep, reshape, drop) never counts as that UI decision. Only an existing, recorded design decision that covers the exact change stands in for it: link it on the card that needs it.
- **A choice about how something looks is shown, not described.** Layout, component, visible wording or behaviour: give each of 2 to 3 options a render, as `references/ui-renders.md` says. Process and code decisions stay text.
- **Every card has a free note field.** The user's wording is data the session must read, not decoration.
- **Answers and notes are stored in the page's database, never only copied, on the hosted and the local adapter alike.** Open the database through the artifact port's `db-open` before the code that uses it runs (hosted: declare it; local: the localhost database server, the page opened at its `http://127.0.0.1` address), and resolve it in the page with the port's `openDb()`. One document per decision at `answers/<id>` with `choice`, `note` and `at`; the general note is the single document `notes/general` with `text` and `at`. Save on change, never on load, never seed starter data. A card with no stored document is undecided: the preselected default is a proposal, never an answer.
- **The «Note» tab is one free field with its own «Salva note», saved to `notes/general`; «Copia risposte» includes it.** A note on a card is that card's `note`; the general one is the person's words for the whole sheet and is data a session must read, like any card note.
- **A copy button stays** for pasting answers into another session. It is the fallback, not the way answers travel.
- **"Check the decision artifact" means read the stored answers first**, from the database with the port's `db-read` (hosted `db_list`/`db_get`, local the JSON files; never the page text, which only shows defaults), `answers` and `notes/general` both, then act on them. Report each decision as answered, undecided or stale. Never ask the user to paste what is already stored.
- **Compare before acting.** A stored answer, the sheet's recommendation and the latest note on the tracker issue can disagree. Name every conflict in one line each and ask the user which stands; the later user decision wins, never the sheet's default.
- **A correction from the user changes this skill in the same session.** When the user corrects how a page was built or styled, edit this skill (and its references) before or with the page, never only the page.
- **Keep the sheet true.** When the facts behind a card change (a fix already shipped, a cause disproved), edit that card, say what changed on it, and keep the stored answers and ids. Never reuse an id for another decision.
- **Link it from the tracker umbrella issue** next to the decisions list, and update the card status there when a decision is answered.
- **Emoji and icons for readability, on every page this skill builds.** A mark lets the reader find a part before reading it: an emoji before each section heading, each sub-heading and each table row label, and on status words (✅ decided, 💡 proposal, ⚠️ risk). One mark per place, the same mark for the same meaning across the page, always beside the word and never instead of it, never inside a sentence. Wrap an emoji in `aria-hidden`. Tabs and controls take small inline outline icons in the text colour, hidden where the width is short. Card ids, stored answers and data keys carry none.
- **The page is a plan artifact, not a bare sheet.** A document tab with the plan (TL;DR, what was found, the ranked plan as a table, what is still open, the issues it created), then «Decisioni» with the cards, then «Note» (one general note field for what fits no card), then «Versioni». Open decisions are counted on the «Decisioni» tab and listed in the plan with a link to their card. A page that holds only cards is not enough when a plan exists. **A PRD is the exception:** its document tab follows `references/prd-layout.md` (problem first, then the customer's situations in plain sentences, tables rather than lists, ids small, registers in appendices), not this plan structure.
- **Look: the template's layout, the repo's palette.** Layout, type, tabs and cards never change. The colours come from the repo's `DESIGN.md`: replace the values in the template's palette block (the `:root` variables, light and both dark blocks) with that file's, and keep the variable names. A repo with no `DESIGN.md` keeps the template's colours.
- **Structure and behaviour** follow `references/decision-sheet-layout.md`; the old PRD artifact is only a behaviour reference (sub-tabs, hash routing-doing, build once, database snapshots), not a style one.
- **Build the cards once**, then update pill, visibility and saved text on each snapshot; rebuilding on every keystroke loses focus and typed text. Keep the document schema of the sheet when restyling an existing one (`choice`, `note`, `at`), so stored answers still load; «Riapri» writes `reopened: true` instead of deleting, and a card is decided when it has a `choice` and `reopened` is not true.
- **Private, small, plain.** The page stays owner-only until the user shares it. Ids and keys only: no customer names, no emails, no secrets, no raw customer data.
- **Write the card text in the repo's `Copy language`**, falling back to the user's language. Skill files stay English.
- **Publish and edit without asking** (an artifact starts private); sharing is the user's, from the page's menu.

## Steps
1. Call the artifact `guide` with intent `other`; read `describe_capabilities` for the database; read the repo's design-system document (Plannix: `DESIGN.md` § Documents) and the components it names.
2. New sheet: copy the template, fill the data from the cards above, publish, then declare the database; existing sheet: read the page, declare the database first, then edit. Keep ids and keys so stored answers still load.
3. Reading: list `answers`, join with the cards, report the table (id, answer, note, status) and the conflicts, then continue the work the answers unblock.

## Report
The sheet link, the table of answers, the conflicts, then one ask-user for the next decision or step.

## Deeper references
- `references/artifact-mechanics.md`: database shape, page code, rules and the tools that read it.
- `references/plan-decisions-template.html`: the page itself; its data shape is in `references/artifact-mechanics.md`.
- `references/decision-sheet-layout.md`: the page structure, tokens, card anatomy and data rules to mimic from the PRD artifact.
- `references/ui-renders.md`: how to make the renders of a UI choice; read it before adding one.
- `references/prd-layout.md`: the document tab of a PRD page; read it before writing or restructuring a PRD.
