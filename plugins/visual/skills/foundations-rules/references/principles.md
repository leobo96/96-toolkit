# Design principles

The one list the builder works from and the reviewer scores. The builder checks its work against every principle before handoff and never scores it. The reviewer cites a principle ID in every finding; a remark with no principle, gate or detector ID is a note and costs no points. How a score is computed from broken principles: `visual:reviewing-critique-visual`, scoring and report.

Each principle: what must be true, and the severity when it is broken. P0 blocks, P1 major, P2 minor, P3 polish.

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
| BR-2 | A competitor's name and logo would not work unchanged on it | P1 |
| BR-3 | One icon style and one treatment for the same thing on every screen | P3 |

### Composition (CO)

| ID | Pass when | Severity |
|---|---|---|
| CO-1 | Spacing groups: tight within, generous between, varied enough that sections read as units | P2 |
| CO-2 | One container width and one grid logic per page; one skeleton per deck section type | P2 |
| CO-3 | Surfaces (tiles, cards, slabs, bands) follow the named surface types for elevation, background and border | P2 |
| CO-4 | It holds at every drawn width: nothing wraps a label off its mark, breaks a card or leaves an orphan control | P2 |
| CO-5 | Alignment and image crops do not fight the grid | P3 |
| CO-6 | At most one authored motion moment, ease-out from a visible default, with a reduced-motion path (no path: P0) | P2 |

### Typography (TY)

| ID | Pass when | Severity |
|---|---|---|
| TY-1 | Few, distinct type roles from the project's scale, no one-off sizes | P2 |
| TY-2 | Hierarchy carried by size and weight before colour; headings step clearly from body | P2 |
| TY-3 | Readable measure (65 to 75 characters guided by the column), display at most 6rem, tracking not below -0.04em, no justified body text | P2 |
| TY-4 | Columns of amounts and figures use tabular numerals and one decimal format | P2 |
| TY-5 | Names and short labels do not split mid-phrase | P3 |

### Colour (CL)

| ID | Pass when | Severity |
|---|---|---|
| CL-1 | Text meets 4.5:1 (3:1 large) on its actual ground | P0 |
| CL-2 | Every colour is a palette token; one neutral family; secondary text on colour is tinted from the ground, never grey | P2 |
| CL-3 | One vivid element per view, never as background unless the system says so | P2 |
| CL-4 | Colour never carries meaning alone: an icon, label or shape goes with it | P1 |
| CL-5 | A dark ground has a reason | P3 |

### Affordance (AF)

| ID | Pass when | Severity |
|---|---|---|
| AF-1 | One primary action per view, labelled with the verb the visitor came for | P1 |
| AF-2 | Links look like links, buttons like buttons, nothing decorative imitates either | P2 |
| AF-3 | Hover, pressed, focus, disabled, loading, selected, empty and error states are drawn where they can happen (invisible focus on web: P0) | P2 |
| AF-4 | A control behaves and looks the same wherever it appears, and its purpose is clear without trying it | P2 |
| AF-5 | Targets are at least 44px on touch surfaces | P1 |
| AF-6 | Terms are stated where the decision is made; a diagram says what to look at | P2 |

### Information density (DE)

| ID | Pass when | Severity |
|---|---|---|
| DE-1 | Load matches the mode: one argument per section with proof beside it (Persuade), scannable structure (Read), the work carries the page (Experience), grouping by job that survives real and worst-case data (Operate) | P2 |
| DE-2 | Every icon, line, badge, caption, container and word breaks something if removed; nothing is said twice | P3 |
| DE-3 | Slides: one idea per slide, pacing relief after dense runs, speaker notes carry what the slide must not | P2 |

### Persuade only (PE)

| ID | Pass when | Severity |
|---|---|---|
| PE-1 | Claims come from supplied proof; placeholders are marked and never presented as real (invented proof: P0) | P1 |
| PE-2 | Named objections are answered where they arise, with real risk reversal beside the ask | P1 |
| PE-3 | The page keeps the promise of what sent the visitor, with one primary action | P1 |
| PE-4 | Public page floor: title, meta, favicon, share image, landmarks, alt text, skip link, designed 404, privacy and terms | P1 |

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

## Related piling up

Three or more broken P3 principles in one dimension are one P2 finding that names them.
