# Design tokens, layout and motion

## Tokens
- **Colors come from the project's token set only**, never raw palette values or default-Tailwind hexes. Text hierarchy through tokens (default, secondary, muted, subtle); the disabled step is never for readable text.
- **Spacing uses the semantic scale** (`gap-xl`, `p-3xl`), never raw numeric utilities (`gap-4`, `p-6`).
- **Sizing uses named tokens** (`max-w-560p`), never arbitrary values (`max-w-[560px]`).
- **Text goes through the typography component with a `preset`**, never ad-hoc `size`/`weight` props. `colorScheme` only for semantic overrides (feedback colors, on-accent text on solid fills). Title scale: page `title-1` 24, section `title-2` 20, card and list heading `title-3` 16 (there is no `heading` preset); `numeric-*` figures are 600.
- **Interactive selectors with state use the shared toggle-group or radio-group**, not custom buttons.
- **Dates**: `date-fns` `format()`, never `toLocaleDateString()`.
- **Fields match buttons' corner radius.** Input, textarea and field-shaped triggers share the button radius; library primitives default to a larger one, so a new wrapper must override it.

## Layout
- **New pages declare their layout wrapper** (e.g. a `getLayout` that supplies the sidebar shell).
- **Stacked UI blocks always get a gap** (a list then an alert, a card then a card, a form then a note): wrap siblings in a flex/grid container with a spacing token (`gap-xl`, `gap-3xl`), never rely on adjacency or a block's own margin.

## `className` only on HTML elements; layout and look apart
- **`className` is valid only on native HTML elements** (`div`, `ul`, `li`, `a`, `section`, `span`...). A component never takes it, never forwards it and never accepts a look/class prop under another name.
- **No layout components.** `Box`, `Stack` and `Grid` primitives are not used: layout is the HTML element with token classes (`<ul className="flex flex-col gap-12">`).
- **Layout and look sit on different elements.** Layout (display, flex/grid, gap, padding, margin, width/height and min/max sizes, position and inset, scroll-margin, columns, areas, placement, alignment) goes on the wrapper or structural element; look (colour, border, background, shadow, radius, opacity, transition, filter, hover/focus/dark states, animation) goes on the element inside. No single `className` string mixes both. Responsive layout is the variant classes on the layout element.
- **Wrap by default.** To space, align or restyle the container of a component, wrap it in an HTML element carrying the classes. Do not add a prop to the component for it.
- **Components expose real variants only.** A prop from `tv()` (`VariantProps`) names a state or style of the component (`size`, `tone`, `linked`, `compact`). A prop that maps to one utility (`mb`, `gap`, `w`, `p`, `className` renamed) is a masked class and is not allowed.
- **Text always through the typography component** with a role (a real variant). An element that holds text (`p`, `h1-h6`, `span`, `li` text, `a` text, `button` label) renders `<Typography preset="role">`; it sets no `text-*`, `font-*`, `leading-*`, `tracking-*`, `uppercase`/`italic` or text-colour class. A new look is a new role. `typeRole` is not exported and must not be used — there is no escape hatch that puts role classes on a plain element. An element that needs layout plus a role wraps `<Typography>` inside a layout-carrying HTML element (layout on the wrapper, role on the Typography).
- **Enforce** with check scripts in `lint`: a `className` string mixing layout and look classes, a text class outside the typography component, a `className` prop or `className=` on a component tag, a variant prop named after a utility, any `typeRole(` call.

## Motion
- **Time motion with tokens, never a literal**: `duration-(--duration-*)` / `ease-*` tokens in CSS, shared duration and easing constants in JS animation. Duration limits are owned by `agentic-manager-product-design-ui-motion-rules`.
- **Animate `transform` and `opacity` only.**
- **Reduced motion**: CSS is covered by one global guard; JS animation components gate on a reduced-motion hook.
- **Page loading belongs to the router**, not page components. Data a loader awaits gets no in-page skeleton or entrance. A section fed by a read the loader deliberately doesn't await reserves its final size and fades in (~150ms).
- **Stagger only rare moments** (welcome, onboarding, empty to filled), never a daily page.

## Tailwind token traps
These type-check and silently no-op.
- **An undefined color utility emits no rule.** With a theme reset (`--color-*: initial`), `text-brand-950` for a token that doesn't exist is inert: the element keeps its inherited color and no type-check or lint catches it. Verify the token exists in the theme file before using a step.
- **A theme namespace reset reroutes utilities.** With `--container-*: initial`, `max-w-2xl` falls through to the `--spacing-*` namespace and resolves to a tiny spacing value; `text-2xl` emits no rule at all under `--text-*: initial`. Use the project's explicit named size tokens, and confirm the emitted CSS in devtools.
- **Don't use the default Tailwind gray hexes** when the project defines its own neutral palette; check the palette file.
- **Visual values come only from the shipped ui-designer doc.** A decision marked "decided, rolling out" is off-limits until it ships.
- **A documented accessibility trade-off is a decision, not a bug.** E.g. feedback surfaces using `-600` text on a `-100` tint knowingly sit below WCAG AA; don't "fix" it without a ui-designer decision.
- **Check that an unfamiliar or custom utility emits CSS.** Tailwind silently ignores unknown classes.
- **With `cn()`/tailwind-merge, overriding a responsive class needs the same breakpoint** (`sm:max-w-lg` → `sm:max-w-none`).

## Preset migrations
- **Never blanket-migrate call sites onto a color override** (e.g. Typography `colorScheme="current"`, a semantic accent). It is right only where the parent owns the color and the site already inherited it on purpose. Mechanical replacement is fine only where the result is provably identical; every long-tail site is opened and checked visually (story or live page), then gets the nearest preset, a new preset (3+ sites share the intent), an accent the ui-designer genuinely needs, or raw axes with a comment.
- **Consolidating presets adopts the target preset's look.** Group by (old preset, new preset), apply fully, review before/after pairs. Never add an override to keep the old pixels; add one only where the owner rejects a group's result. A request that says "expect visual changes" makes a pixel-preserving plan a misread.
