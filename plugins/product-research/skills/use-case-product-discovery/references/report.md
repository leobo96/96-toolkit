# The discovery report deck

Build the deck through the `slide-deck` dependency, which resolves the design
system and follows the `slide-design` dependency for how slides read: action
titles, diagrams, sources, notes, deck length and the cover's status line.
Those rules are not repeated here; this file holds only what a discovery
report adds.

The deck answers four things in order: what the feature does today, the
limits found, what users asked, and what are we forgetting.

| # | Slide | Visual |
|---|---|---|
| 1 | Cover | title, date, status (provisional or decided) |
| 2 | The answer: recommendation and the decision asked | 3 boxes: now, next, not |
| 3 | What users asked: N different problems | one card per job; bugs apart |
| 4 | How strong the evidence is | claims on an E0-E3 ladder |
| 5 | How the feature works today | flow with blocks and branches |
| 6 | The limits and what each request hits | request x limit matrix with side effects |
| 7 | Outcome and opportunities | opportunity solution tree |
| 8 | The options | comparison on the four risks |
| 9 | What goes first | value x effort plot |
| 10 | What must be true | assumption map, importance x evidence |
| 11 | How we will know | test, metric, baseline, stop rule |
| 12 | What are we forgetting | open questions and next steps |

For a new feature, slides 5 and 6 become the nearest existing flow and the
gap.

Rules:

- The status is **provisional** while any interview question that changes the
  recommendation is unanswered.
- A discovery report ships with no placeholder, marked or not.
- Say which sources were not read on slide 4 or in the appendix.
