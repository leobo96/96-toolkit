# The discovery report deck

Build the deck through the `slide-deck` dependency, which resolves the design
system and follows the `slide-design` dependency for how slides read: action
titles, diagrams, sources, notes, deck length and the cover's status line.
Those rules are not repeated here; this file holds only what a discovery
report adds.

A discovery report is a report: take its order from the report structure of
the `slide-design` dependency. This file says what fills each part.

The deck answers four things: what the feature does today, the limits found,
what users asked, and what are we forgetting.

| Part | Slide | Visual |
|---|---|---|
| Summary | the recommendation and the decision asked | boxes: now, next, not |
| Problem in a few highlights | what the feature is, with one example | before and after |
| | the problem | at most three large figures |
| Method | how the discovery was run | sources to conclusion flow |
| What users ask | usage over time | chart |
| | N different problems | one row per job, in the user's words; bugs apart |
| | how strong the evidence is | claims from opinion to observed behaviour |
| How the feature works today | the current path | flow with blocks and branches |
| Options | outcome and opportunities | tree from the goal to the solutions |
| | what goes first | value x effort plot |
| | what must be true | what to check first |
| Conclusions | the order of work and how we will know | timeline with the stop rule |
| | what are we forgetting | open questions |
| Appendices | limits, side effects, the four risks, signals | tables |

For a new feature, the current path becomes the nearest existing flow and
the gap.

Rules:

- The report is **provisional** until the skill's final phase says
  otherwise. The method slide says who was asked, how many
  answered and what is still unknown.
- A discovery report ships with no placeholder, marked or not.
- Evidence grades, requirement numbers and framework names stay in the notes
  or the appendices: main slides say it in plain words.
- Say which sources were not read on the method slide or in the appendices.
