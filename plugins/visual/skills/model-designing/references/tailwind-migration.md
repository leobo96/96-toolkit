# Migrating a hand-written stylesheet to Tailwind v4 tokens

Playbook and traps from leobo96.github.io (PR #8 spacing scale and type roles, PR #9 Tailwind). The end state: the token file holds design tokens only, components are utilities in the markup, and what utilities cannot say lives in small files.

## End state

| File | Holds |
|---|---|
| `marginalia.css` (token file) | `@theme static` tokens, custom variants, dark remap, layout variables that follow viewport or state. No component rules. |
| `type.css` | `--text-<role>` tokens (size, line height, tracking, weight per role). |
| `motion.css` | `animate-*` tokens with their `@keyframes`, and JS-driven state (`.reveal`). |
| `base.css` | Reset, body, links, selection, focus ring, reduced-motion and print globals. Sits in a layer below the utilities. |

`DESIGN.md` mirrors the token file; the sync script reads only `@theme` and the dark block.

## Method: staged, verified, deletable

1. Put the old stylesheet in a layer below the utilities (`@layer theme, legacy, utilities; @import "./legacy.css" layer(legacy);`). A utility then always beats a legacy rule, so a half-migrated element is never ambiguous.
2. Migrate small to large (footer, toggle, hero, about, entries, stack, rail, then type roles and base). Each stage deletes the matching legacy rules in the same commit. Tool: a script that removes exact selectors, including inside `@media`, and the comments above them.
3. Verify each stage with a computed-style fingerprint, not by eye (below). Look at the page only for what the fingerprint cannot see: hover, focus, motion, print.
4. Finish by deleting the legacy file. Update the design-check script's scan target and the rules in `DESIGN.md` in the same change.

## Verification harness

Load the page in same-origin iframes at every width and state, read `getComputedStyle` of every element and its `::before`/`::after` for ~80 properties, save JSON per build, diff two builds.

| Cover | Why |
|---|---|
| Widths 1440, 1100, 1024, 900, 640, 480, 390, 320, light and dark | Responsive rules and the dark remap |
| Viewport heights at each height breakpoint (850, 760, 640, 479, 438) | Height media queries are invisible at one height |
| Collapsed or toggled states set through the root attribute | State variants |

Normalise before diffing: skip elements hidden in both captures and everything inside a subtree hidden in both; ignore transition properties, opacity and transform (reveal), border style and colour on zero-width borders; treat `flow-start` and `flex-start` as equal.

Harness noise, not regressions:
- Dark captured mid-transition shows `oklab` colours. Set the theme attribute three times, 400ms apart, and re-capture before believing it.
- A state set through an attribute right after load can be reset when the framework hydrates. Re-run that one state with a longer wait before calling it a bug.
- A backgrounded tab runs slowly. Call the run function without `await` and poll the saved file.

## Traps

| Trap | What happens | Fix |
|---|---|---|
| No `--spacing-0` | `m-0`, `p-0`, `last:mb-0` silently produce nothing once `--spacing-*: initial` | Define `--spacing-0: 0px` |
| Resetting the default namespaces | Default `p-4` is 16px, not your 4px | `--spacing-*`, `--color-*`, `--font-*`, `--radius-*`, `--ease-*`, `--breakpoint-*: initial` in the `@theme` block, then define yours |
| Layout var outside the theme (`--page-gap`, `gap-[var(--page-gap)]`) | No utility; arbitrary-value class repeats the var | Name it `--spacing-<name>` in `@theme static`, use `gap-<name>`; the sync script strips the `spacing-` prefix |
| Px literal inside a spacing `calc()` | Bypasses the scale | `calc(var(--spacing-content-max)+var(--spacing-56))` |
| Default namespaces left on (`text`, `leading`, `shadow`, `container`, `black`/`white`) | Base Tailwind tokens leak into markup | Start `@theme static` with `--*: initial`; classes like `bg-black/5` then generate nothing, so remove them |
| Arbitrary value `[..]` for a property with no namespace | Bypasses the tokens | Named `@utility` or `@custom-variant`, named by meaning; enforce with a check script in `lint` |
| Sizes in the `--spacing-*` namespace | `w-portrait` reads a spacing token; padding and width share one scale | Keep sizing in `--size-*` and generate `w-size-*`, `h-size-*`, `min-w-size-*`, `max-w-size-*` with functional `@utility` rules (`--value(--size-*)`); a spacing class never reads a size token, enforced by a check |
| `max-[1100px]:` | Exclusive (`width < 1100`) | `[@media(max-width:1100px)]:` for inclusive |
| `max-*` of an integer breakpoint | Closes the 1024-1025px fractional gap the old integer queries left | Intended; note it in the PR |
| `border-dotted` | Styles all four sides, other sides default to a 3px width | `border-0 border-t border-dotted` |
| Two utilities for one property on one element | Winner is stylesheet order, not class order | Exclusive conditional branches, or let `className` replace the defaults whole |
| `translate-x-*` | Sets `translate`, not `transform` | `[transform:...]` when the computed transform must stay |
| `grid-cols-2` | `repeat(2, minmax(0,1fr))`, not `1fr 1fr` | `grid-cols-[1fr_1fr]` when the old value was `1fr 1fr` |
| Gradient background utility | Sets `background-image` only; the UA button colour shows through | Add `bg-transparent` |
| Variant specificity | `rail-collapsed:` is a `:where()` variant, so it loses to a later same-property variant even where the old selector had higher specificity | Compound variant (`rail-short:rail-collapsed:`), which sorts after single ones |
| Order of custom variants | Sorted by declaration order; a taller height step must come first | Register 850, 760, 640, 479, 438 in that order |
| JS hook classes (`.entry`, `.book-row`, `.reveal`) | Removed with the old CSS, scroll-reveal silently stops | Keep marker classes; grep `querySelector` and `classList` before deleting |
| Class used by a `querySelector` in a handler | Selector breaks when the class goes | Give the element an `id` or data attribute and update the selector |
| Dead rules | Rules for classes no element carries any more (after a refactor to roles) are no-ops; migrating them "faithfully" invents styles | Check the markup first; drop them, and say if dropping hides a lost look |
| Roles that set no colour on a link | The link state owns colour; a role colour breaks hover | Keep link-inside roles colourless |
| Animation on a parent's `> *` | Beats a child's own `animate-*` | Exclude the child (`*:not-data-draw:animate-hero-rise`) |
| Unlayered CSS beats `@layer` utilities | Token-file rules outside `@theme` (the dark remap) win over utilities | Only variables there, never properties |
| `color-scheme` | A layered rule no longer overrides an unlayered one; dark inherits `dark` | Decide and report it |

## Process traps

- **Never format a directory.** `biome format --write src` touched a dozen unrelated files twice. Format the files you changed by name.
- **Never stage with `-A`.** Hooks block it; stage explicit paths.
- **Stacked PRs:** after squash-merging the base, `git rebase --onto origin/main <old base tip> <branch>` drops the base's old commits; then force-push with lease and retarget.
- **A regex pass over markup** corrupted a template-literal id once. Re-read the diff of every scripted TSX edit.

## Type roles

- A role is a `--text-<role>` token plus utilities, one map in the Typography component. Call sites pass the role and the tag, never size, weight or colour, and no `className`; layout goes on a wrapper.
- Roles own style (not call sites): a new look is a new role.
- Phone sizes are tokens too (`--text-<role>-phone`).
- The check fails on size, weight or colour props at call sites and on raw px in padding, margin or gap.

## What the fingerprint cannot see

Hover and focus states, print, motion, the focused skip link. Check them separately: focus the element and compare computed styles with the old build; force `@media print` to `all` in an iframe's stylesheets and screenshot; sample opacity and transform over time for animations.
