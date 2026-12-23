# PRD page layout

For a page that states a feature's requirements (a PRD). It replaces the «Piano» tab of `decision-sheet-layout.md`: «Decisioni», «Note», «Versioni», cards, data and tokens stay as written there. Triage, audit and other plan sheets keep the plan layout.

The masthead drops the C / D / A legend of the plan layout. The reader is someone who was not in the conversation. The document reads as what the customer will be able to do, not as a log of the work.

**Tables before lists.** Anything with more than one item of the same kind is a table, not a bullet list. Every column says something (a one-column table is a list in a box), at most three columns, no sideways scroll on a phone. Prose stays for «In short» and the «Today» line.

**Marks.** The emoji rule of `SKILL.md` applies: one on every section and situation heading, one on every row label of the problem and requirement tables, one on «Today», one on each status (proposal, decided). A requirement keeps its mark when it moves or is rewritten.

## Order of the «Piano» tab
Headings in the repo's `Copy language`. When the source says nothing, write that it is unknown: never invent a point, a «Today», a target or a date. An appendix with nothing to list is left out.

1. **In short**: what it is, for whom, why, the one idea of the solution, in two short paragraphs; then the callout with the open-decision count and a link to the cards. Every domain word is explained where it first appears.
2. **The problem**: table problem, what shows it. Up to six rows, only as many as the evidence supports: a bold plain sentence and its evidence (a number with its base and period). No solution here.
3. **What the customer will be able to do**: the body of the document. A few situations (three to five), each titled with what the person would say («Do I need to act?»). Per situation:
   - «Today:» one sentence.
   - table moment, what the person will be able to do: one row per requirement, a two or three word label and one plain sentence saying what the person sees or does.
   Then one table of the same shape for what holds in every situation (empty, blocked, maintenance, saving).
4. **How we will know it works**: table goal, measure, today. A missing target is said, never invented.
5. **What ships and when**: table order, what, how sure (decided, proposed, open). Then the steps to development with who does each.
6. **Risks, doubts and limits**: three tables: risk and where it weighs; question for the prototype and where it weighs; what will not be done and what happens instead.
7. **Appendices**, each a section titled «Appendix: …»: every request with its decision and requirement ids, decisions already taken, screens, calculation rules and sources.

## Requirement sentences
- A requirement that depends on an open decision says what is still to be chosen, and carries the tag.
- A requirement is settled only when a person or a stored answer decided it; otherwise it is a proposal.
- One sentence, the customer as subject, no internal names, no passive list of fields.
- The id (`R12`) sits under the row's label, small and muted: it serves linking, not reading. Ids are never renumbered or reused; their order on the page follows the situations, not the numbers.
- Status is a tag only when it is not settled: «proposal», or «to decide · D4» linking to its card. A settled requirement carries no tag, so the page needs no status legend.
- Say each rule once: the body states it, the appendix only indexes it. A key number may return in the summary and the measures table.

## Before publishing
- Every requirement id that is not retired appears once in the body. Check it with the build script, not by eye.
- A reader reaches the problem without passing a register of ids.
- No bullet list is left in the document, and at 390 px no table is cut off. Measure each table, not the page width.
- Cards, stored answers and ids are untouched by a rewrite of the document.
