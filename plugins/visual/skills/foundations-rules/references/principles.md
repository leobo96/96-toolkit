# Design principles

The one list the builder works from and the reviewer scores. The builder checks its work against every principle before handoff and never scores it. The reviewer cites a principle ID in every finding; a remark with no principle, gate or detector ID is a note and costs no points. How a score is computed from broken principles: `visual:reviewing-critique-visual`, scoring and report.

Each principle: what must be true, and the severity when it is broken. P0 blocks, P1 major, P2 minor, P3 polish. The severity here is the severity of the finding; only a floor failure (contrast, invented facts, content lost, clipped or unreachable, broken image, link or form, focus or reduced motion missing) raises it to P0.

A decision is recorded when `DESIGN.md`, the brief or the dispatch states it; the newest dated one wins, and the finding says which was used. A recorded decision is not graded.

## When two principles fit

| Case | File under |
|---|---|
| A colour or shape off its token | BR-1 |
| A type size off the scale | TY-1 |
| The same control behaving differently | AF-4 |
| The same thing only looking different | BR-3 |
| A wrap that breaks a box or strands a control alone on a new line | CO-4 |
| A phrase split inside text that still fits | TY-5 |
| A layout or control that differs from a recorded decision | CO-7 |

Pick the set by what is judged:

- **Screen set**: anything drawn or rendered (page, app screen, canvas board, deck).
- **System set**: a `DESIGN.md` and its tokens, components and contracts.

## Screen set

Surfaces, layout and spacing are judged in Composition; empty, loading, error and disabled states in Affordance; icons in Affordance (meaning, target) and Brand (style).

### Hierarchy (HI)

| ID | Pass when | Severity |
|---|---|---|
| HI-1 | The first thing seen is the subject's most characteristic thing, clearly larger or heavier (about 1.5 times) than its neighbours | P1 |
| HI-2 | One earned emphasis zone per surface | P2 |
| HI-3 | Section order follows the visitor's argument or task; on slides, action titles alone tell the story and the cover promises what the deck proves | P1 |
| HI-4 | The reader can tell where they are: current item marked, breadcrumb and table of contents levels consistent across sibling screens | P2 |

### Brand consistency (BR)

| ID | Pass when | Severity |
|---|---|---|
| BR-1 | Colours, type roles and shapes come from `DESIGN.md`; drift is named by token. A recorded exception with a reason is decided, not a finding | P2 |
| BR-2 | A competitor's name and logo would not work unchanged on it (Operate: only identity drift counts) | P1 |
| BR-3 | One icon style and one treatment for the same thing on every screen | P3 |

### Composition (CO)

| ID | Pass when | Severity |
|---|---|---|
| CO-1 | Spacing groups: tight within, generous between, varied enough that sections read as units | P2 |
| CO-2 | One container width and one grid logic per page; one skeleton per deck section type | P2 |
| CO-3 | Surfaces (tiles, cards, slabs, bands) follow the named surface types for elevation, background and border | P2 |
| CO-4 | It holds at every drawn width: nothing wraps a label off its mark, breaks a card or strands one item of a row alone on a new line | P2 |
| CO-5 | Alignment and image crops do not fight the grid | P3 |
| CO-6 | At most one authored motion moment, ease-out from a visible default, with a reduced-motion path (no path: P0) | P2 |
| CO-7 | Layout and controls match the recorded decisions | P2 |

### Typography (TY)

| ID | Pass when | Severity |
|---|---|---|
| TY-1 | Few, distinct type roles; every size is a role of `DESIGN.md` or of the project's type utilities | P2 |
| TY-2 | Hierarchy carried by size and weight before colour; headings step clearly from body | P2 |
| TY-3 | Readable measure (65 to 75 characters guided by the column), display at most 6rem, tracking not below -0.04em, no justified body text | P2 |
| TY-4 | Columns of amounts and figures use tabular numerals and one decimal format | P2 |
| TY-5 | Names and short labels do not split mid-phrase | P3 |

### Colour (CL)

| ID | Pass when | Severity |
|---|---|---|
| CL-1 | Text meets 4.5:1 (3:1 large) on its actual ground | P0 |
| CL-2 | One neutral family, no more non-neutral colours than the project's limit; secondary text on colour is tinted from the ground, never grey | P2 |
| CL-3 | One vivid element per view, never as background unless the system says so | P2 |
| CL-4 | Colour never carries meaning alone: an icon, label or shape goes with it (a lightness difference is not enough) | P1 |
| CL-5 | A dark ground has a reason | P3 |
| CL-6 | Control borders and icons that carry meaning reach 3:1 | P2 |

### Affordance (AF)

| ID | Pass when | Severity |
|---|---|---|
| AF-1 | One primary action per view, labelled with the verb the visitor came for | P1 |
| AF-2 | Links look like links, buttons like buttons, nothing decorative imitates either | P2 |
| AF-3 | Hover, pressed, focus, disabled, loading, selected, empty and error states are drawn for every control that can reach them; a state another drawn state implies (loading implies failure) can happen. All gaps are one finding | P2 |
| AF-4 | A control behaves and looks the same wherever it appears, and its purpose is clear without trying it | P2 |
| AF-5 | Targets are at least 44px on touch surfaces; links inside a sentence are exempt | P1 |
| AF-6 | Terms are stated where the decision is made; a diagram says what to look at | P2 |
| AF-7 | Web pages have landmarks, alt text, a skip link and a designed 404 | P1 |

### Information density (DE)

| ID | Pass when | Severity |
|---|---|---|
| DE-1 | Load matches the mode: one argument per section with proof beside it (Persuade), scannable structure (Read), the work carries the page (Experience), grouping by job that survives real and worst-case data (Operate); on slides, never paragraphs pasted from a document | P2 |
| DE-2 | Every icon, line, badge, caption, container and word breaks something if removed; nothing is said twice | P3 |
| DE-3 | Slides: one idea per slide, pacing relief after dense runs, speaker notes carry what the slide must not | P2 |

### Persuade only (PE)

| ID | Pass when | Severity | Counts in |
|---|---|---|---|
| PE-1 | Claims come from supplied proof; illustrative names, round numbers, stock testimonials and unmarked placeholders are invented proof (presented as real: P0) | P1 | Brand consistency |
| PE-2 | Named objections are answered where they arise, with real risk reversal beside the ask | P1 | Information density |
| PE-3 | The page keeps the promise of what sent the visitor | P1 | Hierarchy |
| PE-4 | Public page floor: title, meta, favicon, share image, privacy and terms | P1 | Affordance |

## Intensity

Intensity is a dial the brief sets: bolder amplifies one scoped element and the layout still reads with decoration removed (else CO-1); quieter drops saturation and weight without losing hierarchy (else HI-1); delight is proportionate, still welcome at the hundredth use, and in Operate never delays the task (else CO-6). Fix order: blocked paths, missing states, flow drift, then visual detail.

## System set

| ID | Pass when | Severity |
|---|---|---|
| SU-1 | Surface types are named, each with elevation, background and border | P1 |
| SU-2 | Radii, borders and shadows are tokens; nested radii derive from the parent | P2 |
| CR-1 | Palette roles (primary, surface, inverse, feedback) are defined, each pair with its contrast ratio (a text pair that fails 4.5:1: P0) | P1 |
| CR-2 | Dark mode maps every role | P1 |
| CR-3 | No one-off values outside tokens | P2 |
| TS-1 | A type scale with family, line height and heading hierarchy | P1 |
| TS-2 | Wrapping, truncation and measure rules | P2 |
| LA-1 | Spacing scale and token names, grid and container widths | P1 |
| LA-2 | Breakpoints and what changes at each | P1 |
| HR-1 | Visual weight, reading order and emphasis stated per surface | P2 |
| EC-1 | Empty, error, loading, disabled and overflow behaviour defined per component | P2 |
| IC-1 | Icon set, default per component, sizes and spacing, monochrome or multi-colour rule | P2 |
| IC-2 | Accessible name for icon-only controls; dark mode and print overrides | P2 |

System dimensions: Surfaces (SU), Colour (CR), Typography (TS), Layout (LA), Hierarchy (HR), Edge cases (EC), Icons (IC).

## Counting

A P0, P1 or P2 principle counts once per review, with every place listed inside its finding. For P3, each distinct defect is counted; three or more distinct P3 defects in one dimension are one P2 finding that names them.

A part of a `DESIGN.md` that is missing breaks the principle that asks for it.
