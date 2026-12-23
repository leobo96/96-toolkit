---
name: slide-design-rules
description: Use when designing, restyling or auditing a slide deck or presentation - cover, section dividers, action titles, diagrams, pacing, speaker notes. Not for a landing or web page, and not for app UI.
user-invocable: false
capabilities:
  inputs:
  outputs:
    - name: result
      type: string
      description: Result of the skill execution
  preconditions:
    - skill: design-repository
      reason: References gate
    - skill: visual-review
      reason: Requires visual-review dependency port
    - skill: visual-color
      reason: Requires visual-color dependency port
    - skill: visual-typography
      reason: Requires visual-typography dependency port
    - skill: visual-foundations
      reason: Requires visual-foundations dependency port
  effects:
    - asks_user: false
      writes_outside: false
  eval:
    pass_criteria:
      - Skill completes without error
      - Output matches expected format
    timeout: 60
---


# Slide design

**First:** the `design-repository` gate (Mobbin, Refero).

A deck is a fixed-canvas sequence judged at distance and in order: the
audience holds one idea at a time, cannot scroll back, and reads whatever
the presenter leaves on screen. That is a different discipline from a web
page (scroll, self-paced, judged in the first screen) and from product UI
(repeated tasks, states, coherence). Classify first: if the surface scrolls
or operates, it is not a deck.

Foundations come from the `visual-foundations` dependency (hierarchy,
spacing, surfaces), the `visual-color` dependency and the
`visual-typography` dependency. This skill owns what is specific to the
deck: sequence, action titles, diagram-first evidence, distance legibility,
pacing and speaker notes. The project's design system and tokens win where
they already decide colour, type and shape; fill gaps, do not reopen
settled choices, and never choose a palette or typeface before the system
is resolved.

## 1. Context before composition

- **Read `PRODUCT.md` when it exists** - audience, job, proof ledger,
  anti-goals. It is the context layer every surface consumes; a deck
  without it invents its audience. When it is absent, answer the audience
  questions explicitly before any slide: who, the one main message, three
  to five supporting points, the action wanted.
- **Resolve the design system before any colour or typeface:** the repo's
  `Design system doc` key (`DESIGN.md` when unset) names the tokens; read
  that source and say which wins on a conflict. No system: say the deck
  carries no installed system and use the tokens document alone.
- **Missing data is a finding:** write "not measured", never an estimate,
  and say on the evidence slide or in the appendix which sources were not
  read.
- **Never invent a statistic, quote or logo.** Unknown figures are marked
  placeholders, listed in the report; missing proof cuts the claim, not
  the honesty.

## 2. Direction as artefacts, not adjectives

- When the look is genuinely open, **show directions as real artefacts** -
  a cover plus one content slide per direction, rendered - never as a
  textual menu of styles the user must imagine. Directions differ in
  structure and material, not only in palette; stop and let the user pick
  before building the deck.
- **Borrow one layer from a reference, not the whole outfit:** name the
  single layer taken (grid, type scale ratio, colour proportion, diagram
  grammar), measure it from the reference, and check the result side by
  side against it. A reference is evidence, not a template.
- **Brand assets before colour values:** ask for guidelines, logo and
  existing screenshots first; extract colours from real assets, never from
  memory of what a brand "probably" uses. Detail:
  `references/directions-and-lint.md`.

## 3. Outline: story before slides

Read `references/reader-zero.md`,
`references/clarity-presentation-design.md` and
`references/storytelling-agent-slides.md` first.

- **Write for a reader who knows nothing and distrusts AI text**
  (`references/reader-zero.md`): the deck gives all the context needed to
  understand it, on the slides, before its first finding.

- Open with the main idea the audience must hold, not with background.
  Order the story with the Pyramid Principle or SCQA.
- **Keep the main line to 8-12 slides;** detail goes to an appendix.
- **Show, don't tell:** put the figure, the flow or the screen on the slide
  and let it make the point. Text that describes what could be shown is cut.
- **No bloat:** every element earns its place. Cut repeated words,
  restated titles, decorative boxes and caveats that fit in the notes.
  Never cut the context, the subject or the verb a reader needs to
  understand the line.
- **A report deck follows `references/report-structure.md`** for its order:
  title, summary, index, sections, conclusions, appendices.
- **The cover states the title, the date and the status:** provisional
  while an open question could change the recommendation, else decided.
- Every content slide title is an **action title**: a complete sentence
  stating the so what, never a topic label. If the titles read in sequence
  do not tell the story alone, the outline is wrong.
- **One idea per slide**, one slide per role, topic or decision; at most
  five items in a list. Prefer an assertion with visual evidence to
  bullets.
- **A chart or diagram with a short description is the preferred way to
  explain anything.** Before any list or paragraph, ask what the drawing
  is: a structure, flow, matrix, layering, comparison or number is a
  diagram or chart, and the text beside it is one short description (a
  sentence or two) that says what to see. Draw it with the
  `designing-diagrams` skill; start from the repo's own diagrams when they
  exist. Prose and bullets are the fallback, for what cannot be drawn.
  Detail: `references/diagrams-and-charts.md`.
- A decision deck is a report: the recommendation is on the summary slide,
  and rejected options go to the appendices.
- **Pacing is designed, not accumulated:** alternate density (a divider or
  a single-statement slide after every dense run), put long tables near
  the end and split any that would overflow the canvas, and write speaker
  notes for what the slide must not carry - extra detail and the
  transition sentence. A caveat that changes how a claim is read stays on
  the slide. Notes are part of the design, not an afterthought.

## 4. Compose for distance

- **One visual per slide,** with at most one or two sentences of text
  beside its action title.
- **Every slide with a claim carries its source in a footer line;** speaker
  a caveat that changes how
  the claim is read is on the slide too, because a reader alone does not
  open the notes.
- **Name no customer or colleague** unless the audience needs the name.
- Pick layouts from `references/layout-presentation-design.md` (full
  statement, split, metrics, section divider): impact comes from scale,
  with four levels of text contrast. Its example colours and font are
  ignored; every colour, radius and weight comes from the design system,
  scaled up for the presentation canvas. No off-palette accent, no shadow
  where the system says flat.
- **Legibility floor:** body text readable from the back of the room,
  contrast checked on the actual ground, no meaning carried by colour
  alone. A slide that needs squinting is two slides.
- Section dividers: a dark slide with only the section name as a large
  heading - no eyebrow, lede, footer or illustration - before every
  section (in a report, as `references/report-structure.md` says); use a
  dark ground when the system reserves it for brand moments.
- One illustration per role, actor or concept slide: a flat tile in the
  system palette drawn from the role's job. Illustrations never carry
  text or data. Recipe: `references/illustrations.md`.
- **Informative depth over minimal-text theatre:** a teaching or evidence
  deck may be dense when the density is structured - action title,
  diagram, source line, notes carrying the rest. Stripping a slide to a
  poster slogan destroys the information the audience came for.

## 5. Lint facts, cold read, then hand off for review

- **Facts-only lint before any aesthetic judgement:** broken or missing
  images, text below the legibility floor, contrast failures, overflow
  past the canvas, placeholder figures still unmarked, titles that are
  topic labels, slides with more than one message, diagram ratio (fewer
  than one slide in three carrying a diagram or chart means structures
  are being described in bullets). These are checkable facts; report them
  as facts, with no aesthetic score attached. Detail:
  `references/directions-and-lint.md` and
  `references/common-mistakes-agent-slides.md`.
- **Look ledger:** record what the deck looks like (ground, palette, type
  roles, layout skeleton) so the next deck can deliberately differ;
  decks that are each fine alone and identical together are a system
  failure, not consistency.
- **Cold read before review** (`references/reader-zero.md`): a fresh
  reader gets only the rendered slides and says back what each one means.
  A slide they cannot restate, or a term they do not know, is a defect.
  Fix and repeat with another fresh reader.
- **Never score your own deck.** The output goes to independent review
  through the `visual-review` dependency, the parallel reviewer for
  communication surfaces; a fresh-context reviewer gets the last word.
- **Report** the audience and main message, which design system and
  source were used, placeholder figures, lint findings fixed and left,
  and what was not rendered or not verified.
