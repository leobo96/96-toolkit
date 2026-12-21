---
name: react-component-rules
description: Use when writing or reviewing React 19 + TypeScript + Tailwind UI code - components, pages, containers/presentational splits, forms, contexts, module layout, ui-designer tokens, layout or motion. Component, page-architecture and styling conventions.
user-invocable: false
capabilities:
  inputs:
  outputs:
    - name: result
      type: string
      description: Result of the skill execution
  preconditions:
    - skill: agentic-manager-product-design-ux-rules
      reason: References agentic-manager-product-design-ux-rules in skill body
    - skill: zod-schema-rules
      reason: References zod-schema-rules in skill body
    - skill: storybook-rules
      reason: References storybook-rules in skill body
    - skill: frontend-craft-rules
      reason: References frontend-craft-rules in skill body
    - skill: agentic-manager-product-design-ui-copy-rules
      reason: References agentic-manager-product-design-ui-copy-rules in skill body
    - skill: frontend-api-layer
      reason: References frontend-api-layer in skill body
  effects:
    - asks_user: false
      writes_outside: false
  eval:
    pass_criteria:
      - Skill completes without error
      - Output matches expected format
    timeout: 60
---


# React component conventions

Assumes TypeScript, React 19 (compiler on), Tailwind, react-hook-form + zod. Detail lives in `references/`; read the matching file before touching that area.

## Core rules
- **No redundant information.** Cut any number, label, icon or caption that restates what a neighbour already shows. When in doubt, remove it and see whether anything is lost.
- **Reuse the shared component library before writing a one-off** list, card, table, divider or field.
  - **Text that needs a pill, chip, badge, label, tag or status look is the library's badge component** (in Plannix `Tag`), never a `div` or `span` with border, radius and padding classes around a `Typography`. Before drawing any styled wrapper around text, search the library and the design file's component section for the name of what it looks like (badge, tag, chip, pill, label) and use it with its variants; a wrapper you draw drifts from the design system the first time its tokens change. If no component fits, say so in the plan before adding one.
- **A reusable primitive carries zero domain knowledge.** Named for what it is (`CardList`), never where it is used: a domain prefix means domain leaked in. Props are pure UI. The consumer maps domain rows to items and owns copy, data and interaction.
- **Domain decisions never live in JSX.** A derivation (status to marker, eligibility gate, cross-field check) lives in a hook or arrives from the query as a decided attribute. The component renders what it is handed.
- **Extract a component only for Storybook-worthy states or a loosely-coupled reusable pattern.** Otherwise inline it.
- **Inline single-consumer indirection** (hook, helper, wrapper) unless it names a real concept or a second surface reuses it.
- **Dumb components receive data as props, not hooks.** Pass `query.data.results`, never the whole query object.
- **Semantic HTML**: `<ul>/<li>`, `<header>`, `<footer>`, never `<div>` for them. Navigation is a link wrapping the control, not `onClick={() => navigate(url)}`. A "link" with only `onClick` is a button.
- **Container + Presentational in one file**, container first (for a routed page the page is the container, `references/page-architecture.md`). Presentational is `<Name>`, container `<Name>Container`. The container owns data: it calls the custom query hook (`frontend-api-layer`) and passes `query.data.results` down as props. Stories target the presentational. Props typing: see `references/page-architecture.md`.
- **Layout vs content folders.** Layout shells (page chrome, sidebars, wrappers carrying no domain data) live in a `layout/` folder; content components (what the page shows) live in a sibling `components/` folder under the module/feature folder. A layout file never reads domain data or calls a query hook; a content component never renders page chrome. Never mix the two in one folder.
- **The routing-doing layer owns routing-doing, query params and auth.** A module never imports a router hook; it takes the resolved value or an `onBack` callback as a prop.
- **One source of truth for derived state.** A prop that seeds state goes in the `useState` initializer or `useForm({ defaultValues })`, never a `useEffect` that copies prop to state (async exception: `references/forms-and-validation.md`).
- **Modal/sheet components take the `Overlay` suffix** in file and folder name too (`AddAccountOverlay`), never `Page`, `Modal` or `Sheet`.
- **Trust the framework.** No click-dedupe refs, remount-detection effects or "in case it fires twice" guards.
- **No `useCallback`/`useMemo`** without a stated reason. The compiler memoizes.
- **Never `form.watch()` / `form.formState.*`** (stale under the compiler). Use `useWatch`, `useFormState`, `form.getValues()`.
- **`className` lives only on HTML elements.** Layout (display, flex/grid, position, size, margin, padding, gap) and look (colour, border, background, shadow, opacity, motion, filters) are separate: layout classes on a wrapper or structural HTML element, look classes on the element inside it, so no single `className` string mixes both. There are no layout components (`Box`, `Stack`, `Grid`): write the HTML element with its token classes. Every textual element renders through the typography component with a role (`<Typography preset="role">`) and carries no text size, weight, leading, tracking or colour classes. `typeRole` is not exported and must not be used — there is no escape hatch that puts role classes on a plain element; an element that needs layout plus a role wraps `<Typography>` inside a layout-carrying HTML element. A lint check fails on a mix or any `typeRole(` call. Detail: `references/design-tokens-and-layout.md`.
- **Component variants are defined with `tailwind-variants` (`tv()`)**, not hand-written lookup tables or string joins: `base`, `variants`, `defaultVariants`, `compoundVariants`, `slots` for multi-part components, and `VariantProps<typeof recipe>` for the prop types. A component may expose its `VariantProps`, but only **real variants** (`size`, `tone`, `compact`, `linked`): a prop that just masks a utility (`mb`, `mt`, `gap`, `w`, `className`-by-another-name) is a violation. Use `tailwind-variants/lite` or `twMerge: false` when the project has a custom theme or never merges caller classes. Recipes live next to the component, keyed by meaning. See `principles-coding`: external tool before DIY.
- **An extracted component exposes no `className` prop**, not even by another name. Its own styling lives inside it (its `tv()` recipe and variants). To place or space it, **wrap it in an HTML element** with the classes (`<div className="mb-16"><Card/></div>`): when a conflict between a component's own styling and its context can be solved by wrapping it in an HTML element, the wrapper is the default choice. A new look is a new variant or role, never an override. A lint check fails on a `className` prop in a component's props type or a `className=` on a component tag.
- **Style and motion use the project's tokens**, never raw palette/spacing/arbitrary values or literal durations (see `references/design-tokens-and-layout.md`).
- **Max ~500 lines per component.** Each commented section block is an extraction candidate.
- **A part split into its own file only for readability is a compound sub-component, not a standalone one:** file `gift-share.slot.tsx`, attached as `GiftShare.Slot = GiftShareSlot` (like `Card.Header`), imported only through its parent, with no story or export of its own.

## References
- `references/components.md`: shared primitives, lists/tables/dividers, footers, overlays, formatting, money display.
- `references/page-architecture.md`: routing-doing split, containers, gates and redirects, module/folder layout, contexts, nav lists, domain-logic file split.
- `references/forms-and-validation.md`: RHF + form-schema setup, hydrate/submit mapping, validation placement.
- `references/design-tokens-and-layout.md`: color/spacing/sizing/typography tokens, dates, layout, motion, Tailwind token traps.
- `references/react19-and-traps.md`: react-hook-form render-lag trap, debugging UI/layout bugs.
- Sibling skills: `zod-schema-rules` (schema shapes), `frontend-api-layer` (queries, mutations, optimistic updates, toasts), `storybook-rules` (stories), `agentic-manager-product-design-ui-copy-rules` (copy), `agentic-manager-product-design-ux-rules` (interaction patterns).
- `references/loading-states.md`: one loading state per surface (own markup with loading leaves), the `Loading` story, keeping it level with the loaded layout.
- `references/component-api.md`: designing a component's public API, composition over configuration, compound components, controlled and uncontrolled state, slots, props that are hard to misuse. Working code in `references/component-api-implementation.md`.
- Sibling: `frontend-craft-rules` (performance, forms, touch, mobile-web, AI-code cleanup).
- `references/hardening.md`: edge-case inputs, overflow, i18n, error and state coverage, concurrency, for components that must survive real data.
- `references/scroll-spy.md`: table-of-contents sidebars (click lock, max-ratio active item, retained last-active).
