# Scoring and report

One visual number V out of 100, built from the broken principles in
`visual:foundations-rules`, gated by the
floor and the concept veto. This is the only scoring table: on
communication surfaces V is the review score; on Operate surfaces the
product review composes V with its usability score U (design score =
round(0.5·U + 0.5·V)) and completeness findings cap without a second
visual vote. Show every step of the arithmetic.

## Dimensions

A dimension's 0 to 4 score is computed, never chosen:

| Broken in the dimension | Score |
|---|---|
| Nothing, or P3 only | 4 |
| One P2 | 3 |
| Any P1, or two or more P2 | 2 |
| Any P0 | 1 |

Only a principle ID is scored, in that principle's dimension, at that
principle's severity (floor failures: P0). A gate, detector or
component-check ID is named beside the principle it breaks, never instead
of it; a remark that breaks no principle is a note and costs nothing.
Which ID, how often it counts and how P3 defects add up: the counting and
two-principles sections of the principles. What the artifact cannot show
(motion on a still board, a width nobody drew) goes under "not verified"
and costs nothing; a state that should be drawn and is not is a finding.

One V per product: a review of two products reports two.

Screen set weights change by mode; the dimensions do not.

| Dimension | Persuade/Read/Experience | Operate |
|---|---|---|
| Hierarchy | 20% | 15% |
| Brand consistency | 15% | 5% |
| Composition | 15% | 15% |
| Typography | 15% | 10% |
| Information density | 15% | 20% |
| Colour | 10% | 10% |
| Affordance | 10% | 25% |

System set weights, for a `DESIGN.md`:

| Surfaces | Colour | Typography | Layout | Hierarchy | Edge cases | Icons |
|---|---|---|---|---|---|---|
| 18% | 22% | 18% | 18% | 9% | 5% | 10% |

Operate weights affordance and density because the surface is a tool:
state visibility, target clarity and scanability under real data outrank
brand expression. Floor gates are identical in every mode; Reflex
defaults keep their waiver rule, and conventional Operate layout is not a
Reflex hit.

Score = Σ weight × (dimension / 4 × 100), rounded. A dimension with
nothing to judge scores 4, not n/a. Print one decimal; round half up to
a whole number only when the band and the verdict do not change.

## Caps and verdict

- Any P0, floor failure or concept veto: score capped at 59, verdict
  **Blocked**.
- **Approve with changes**: no P0, but any P1, or score under 85.
- **Ship it**: no P0 or P1 and score at least 85.
- Bands: 90–100 excellent, 75–89 good, 60–74 needs work, 0–59 poor or
  blocked. Never round up into a band.

## Slop grade

Reported on its own, from unwaived detector clusters
(`detector-rules.md`): A no unwaived cluster; B one local cluster; C two
clusters or one carrying the hero/cover; D the template is the design;
F slop plus a floor failure. One line of verdict with the grade, naming
the clusters that earned it.

## Baseline file

`visual-baseline.json`, written each run beside the report, read for
regression:

```json
{
  "schemaVersion": 1,
  "date": "YYYY-MM-DD",
  "target": "<url, path or deck>",
  "surface": "web",
  "modes": { "hero": "Persuade", "docs": "Read" },
  "independent": true,
  "score": 70,
  "dimensions": { "hierarchy": 3, "brand": 2, "composition": 3,
    "typography": 3, "density": 2, "colour": 4, "affordance": 3 },
  "slopGrade": "B",
  "floor": { "contrast": "pass", "invented-facts": "pass" },
  "veto": false,
  "verdict": "Approve with changes",
  "findings": [{ "id": "V-001", "severity": "P1", "dimension": "brand",
    "rule": "cream-palette", "where": "hero", "title": "..." }]
}
```

For a `DESIGN.md` the `dimensions` keys are surfaces, colour,
typography, layout, hierarchy, edgeCases and icons.

Regression compares only runs of the same target, surface and mode set:
report the score delta, per-dimension deltas, and findings new and
resolved (matched on rule + where). Different modes, no delta — say so.

## Report shape

1. Header: surface, mode per section, independent or not, what was not
   rendered or not verified.
2. Verdict and score, dimension table, slop grade, one-line reason.
3. Cold passes: five-second and thirty-second takeaway, mirror test,
   concept veto or its absence.
4. Floor pass/fail; facts-only lint red/yellow/collision as facts.
5. Findings P0 first: ID, severity, dimension or rule id, where,
   evidence, problem, why it hurts this audience, concrete fix,
   confidence. Five to ten well-evidenced beat twenty vague.
6. Detector hits: unwaived clusters, verified waivers, stale ignores.
7. Quick wins: three to five fixes under thirty minutes each.
8. Decided, not graded down; blockers put to the user after the report,
   before the fix handoff.
9. One-line summary: "Visual review: <verdict>, score X/100, slop G,
   N findings (p0/p1/p2/p3), mode <mode>." A canvas board or static screen
   ships on V. A built or exercised product surface also needs the
   Operate lens: without it the verdict line reads "visual base only" and
   no Ship-it is issued.
