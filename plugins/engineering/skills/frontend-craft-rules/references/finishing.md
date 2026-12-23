# Finishing and failure states

Use when building or reviewing the last layer of a screen: stacking, first paint, overflow, and what happens when a request fails.

## Paint and layering

- Decorative layers (glows, gradients, illustrations built in code) get `pointer-events: none`, and `user-select: none` when they hold text.
- A stateful control shows its real value on first paint. Never render a default and then correct it: server and client output must match. A value only the browser knows needs a cookie, an inline script that runs before paint, or a reserved placeholder.
- Align by eye when the maths looks wrong: trim padding on the icon side of a button, fix an asymmetric icon in its `viewBox`.
- The `z-index` scale and the scrollbar rule are in [ui-review-standards.md](ui-review-standards.md).

## Nothing scrolls sideways

Check at 320-390 px. Usual causes: `100vw`, fixed pixel widths, tables and `<pre>` without a scrolling wrapper, long strings without `overflow-wrap`. Fix the element that overflows; `overflow-x: hidden` only hides it, and on a wrapper it also breaks `position: sticky`.

## Requests and pages

Error, empty and retry states, abort on unmount and text overflow inside flex and grid are in the hardening reference of `react-component-rules`.

- A response for an old input never overwrites a newer one: abort the previous request or key the result by its input.
- Unsaved work guards navigation and tab close.
- One `<main>` and one `<h1>` per route, heading levels in order, and `document.title` updated on client-side route changes.
