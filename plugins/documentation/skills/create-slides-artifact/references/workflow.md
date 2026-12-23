# Workflow: creating a presentation

The process from request to handover. Each step names the skill that owns it, what goes in, what comes out, and the gate that decides whether to move on. Step numbers match `SKILL.md`.

```mermaid
flowchart TD
  R[Request: topic, audience, source material] --> S1
  S1["1. Resolve the design system<br/>(Design System artifact, README, tokens)"] --> S2
  S2["2. Audience and message<br/>(who, one message, 3-5 points, action)"] --> O
  O["Outline: one action title per slide,<br/>a drawing planned for each (slide-design-rules)"] --> G1{"Outline gate:<br/>titles read in order tell the story?"}
  G1 -- no --> O
  G1 -- yes --> S3
  S3["3. Start the artifact<br/>(create from the Slides type)"] --> S4
  S4["4. Install the design system<br/>(fonts, designSystems record)"] --> D
  D["Draw each chart and diagram<br/>(designing-diagrams skill)"] --> S5
  S5["5. Write and publish<br/>index + css + cover, then 3-5 slides per publish"] --> S6
  S6["6. Check: facts-only lint, then preview"] --> G2{"Lint clean and rendered?"}
  G2 -- no --> FIX[Fix and republish] --> S6
  G2 -- yes --> CR["Cold read<br/>(fresh reader, slide images only)"]
  CR --> G4{"Every slide restated,<br/>no unknown term?"}
  G4 -- no --> FIX
  G4 -- yes --> RV["Independent review<br/>(design-critique, fresh context)"]
  RV --> G3{"Findings?"}
  G3 -- yes --> FIX
  G3 -- no --> H["Report and ask the next step"]
```

## Steps in detail

| # | Step | Skill or tool | In | Out | Gate |
|---|---|---|---|---|---|
| 1 | Resolve the design system | Design System artifact | the user's default, or the one named | tokens, font files, source of truth | no colour or typeface is chosen before this |
| 2 | Audience and message | `PRODUCT.md`, the `slide-design` dependency | request, source material | one message, supporting points, the action wanted | all four answered; reader assumed to know nothing |
| 2b | Outline | the `slide-design` dependency | step 2 | one action title per slide, the drawing planned for each | titles read in order tell the story; at least one slide in three carries a drawing |
| 3 | Start the artifact | Slides type | title | empty deck, reference pages read | none |
| 4 | Install the design system | Slides type | step 1 | `designSystems` record, fonts under `project/ds/` | fonts load |
| 4b | Draw the figures | the `diagrams` dependency | the outline | one chart or diagram per explaining slide, one visual grammar for the deck | each figure has a short description and a source |
| 5 | Write and publish | file tools, publish tool | outline, figures, tokens | index, stylesheet, cover first, then 3-5 slides per publish | every publish accepted |
| 6 | Check | the `slide-design` dependency lint, browser preview | the published deck | lint findings, rendered dense slides | facts-only lint clean; dense slides rendered or stated unrendered |
| 6b | Cold read | the `slide-design` dependency, a fresh reader | images of every slide, nothing else | what the reader understood, unknown terms | every slide restated correctly; a new reader for each round |
| 6c | Independent review | `design-critique` | the deck link | findings | a fresh-context reviewer has the last word; the author never scores the deck |
| 7 | Report | ask-user | all of the above | link, design system used, placeholders, what was not rendered or verified, next-step question | deck stays private until the user shares it |

## Loops

- Outline gate: a story that does not read from the titles alone goes back to the outline, never to the slides.
- Check and review: every finding is fixed and republished, then the check runs again.
- Revising a deck later: read the live files first, change only the named slides, keep the person's hand edits, republish in the same response.

## What the process never does

- Pick a palette or typeface before the design system is resolved.
- Invent a figure or a quote: unknown numbers are bracketed placeholders, listed in the report.
- Generate slides with a script: slides are written by hand.
- Let the author score the deck.
