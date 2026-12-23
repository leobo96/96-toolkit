# Finishing and failure states

Use when building or reviewing the last layer of a screen: stacking, first paint, overflow, and what happens when a request fails.

## Paint and layering

- Decorative layers (glows, gradients, illustrations built in code) get `pointer-events: none`, and `user-select: none` when they hold text.
- A stateful control shows its real value on first paint. Never render a default and then correct it: read stored state before render, and match server and client output.
- Stack with a small named `z-index` scale (dropdown, modal, tooltip, toast), or `isolation: isolate` on the parent. No arbitrary large values.
- Align by eye when the maths looks wrong: trim padding on the icon side of a button, nudge a play triangle toward its point, fix an asymmetric icon in its `viewBox`.
- Leave the page scrollbar native; restyle only small inner scrollers.

## Nothing scrolls sideways

Check at 320-390 px. Usual causes: `100vw`, fixed pixel widths, tables and `<pre>` without a scrolling wrapper, long strings without `overflow-wrap`. Fix the element that overflows; `overflow-x: hidden` on `body` hides it and breaks `position: sticky`.

## Requests and pages

Error, empty and retry states, abort on unmount and text overflow inside flex and grid are in the hardening reference of `react-component-rules`.

- A response for an old input never overwrites a newer one: abort the previous request or key the result by its input, and debounce typed search.
- Unsaved work guards navigation and tab close.
- One `<main>` and one `<h1>` per route, heading levels in order, and `document.title` updated on client-side route changes.
