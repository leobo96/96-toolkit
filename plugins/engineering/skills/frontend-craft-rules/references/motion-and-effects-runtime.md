# Motion and advanced-effects runtime

Distilled from impeccable (pbakaus/impeccable v4.0.3, Apache 2.0, (c) Paul Bakaus); a rewrite of the model-usable knowledge, not a copy.

Use when implementing motion or an ambitious effect. Whether to animate is decided by the `motion-rules` dependency.

- **Runtime choice:** CSS transitions and keyframes for state; Web Animations API or the project's existing motion library for interruption, sequencing and dynamic values; View Transitions or FLIP for continuity; scroll-driven animation only when the scroll relationship carries meaning. No new dependency for an effect the stack already expresses.
- **Safety:** content visible in the default state so failed scripts never hide the page; avoid casually animating `width`, `height`, `top`, `left`, margins; bound blur, filter, shadow, canvas and shader work to isolated regions; `will-change` only as a targeted hint; stop nonessential loops offscreen or hidden; no autoplay sound without opt-in.
- **Toolkit by goal:** morphing between states (View Transitions, `@starting-style`, springs); scroll-bound (`animation-timeline: scroll()`); beyond CSS (WebGL, WebGPU with a WebGL2 fallback, Canvas and OffscreenCanvas in a Worker, SVG filters); data at scale (virtual scrolling, canvas or WebGL charts, animated data transitions); animating typed values (`@property`); heavy work off the main thread (Web Workers, WASM).
- **Discipline:** every technique degrades gracefully (`@supports`, feature detection, a CSS-only fallback that still looks good); target 60 fps and simplify below 50; lazy-initialize heavy resources near the viewport; pause offscreen rendering; test on a mid-range device.
- **Extraordinary is contextual:** on functional UI the wow is feel (a dialog morphing from its trigger, 100k rows smooth, instant optimistic save), not particles on a settings page. Propose 2-3 directions with trade-offs before building a spectacular effect; one focal moment, never several; never use technical ambition to hide weak fundamentals.

## Building UI motion

- Animate `transform` and `opacity`; never `transition: all`. Keep blur under 20 px.
- Toggled states use CSS transitions, which retarget when reversed; keyframes are for sequences that always finish.
- Set `transform-origin` from the trigger (the variable your popover library exposes).
- In Motion: `initial={false}` on `AnimatePresence` so resting UI does not animate on load, except a deliberate first-run entrance; `mode="popLayout"` so siblings close the gap while an item leaves; an `exit` prop does nothing without `AnimatePresence` around the element.
- A drag dismisses on velocity (distance over time above about 0.1 px/ms) as well as on distance.
- Turn transitions off while the theme switches; pause looping animations off screen.

Whether to animate, easing and duration are design decisions in the `motion-rules` dependency.
