# Immersive scroll

Read when a page plan asks for scroll storytelling, pinned scenes, parallax or
scroll-linked motion. Code is in `scroll-recipes.md`.

## Earn it first

Scroll motion is justified when the scroll relationship carries meaning: a
sequence, a change over time, a before and after, a tour of one object, a
spatial move. If the content reads just as well stacked, ship it stacked.

- Eligible: software, tech and gaming pages, and portfolios or showcases of
  that kind of work. A physical product needs a reason in the decision log.
- Never for a place or a service (`kind-and-copy.md`).
- Not eligible: docs, pricing tables, forms, content the visitor scans or
  returns to, and pages with no strong visual material to move.
- One signature scene per page. The rest of the page stays still.
- The action and the key claim are visible before any scene and are never
  locked behind it. A long scene has a way past it.

## Choose a pattern

| Pattern | Use when | Watch |
|---|---|---|
| Sticky media, scrolling text | one object or screen changes state by step | text and motion never compete for the same spot |
| Pinned scene | one idea needs several beats in one viewport | keep it short; one idea per viewport |
| Stacked cards | a few peer items in order | the stack releases before the footer |
| Horizontal pan | a real left-to-right sequence | show that it moves; keyboard can reach every item |
| Layered parallax | atmosphere behind readable text | decorative layers only, small distances |
| Frame sequence or video scrub | a product must be seen rotating or assembling | weight; needs a still-image fallback |

## Story before mechanics

Write the beats as sentences first: what the visitor knows after each one.
Then map one beat to one state. Build the whole page static and readable,
then add motion on top; it must still read with the motion removed.

## Technology ladder

Stop at the first rung that does the job, and prefer what the project already
ships.

1. CSS `position: sticky`.
2. CSS scroll-driven animations (`animation-timeline: scroll()` / `view()`)
   inside `@supports`, with the finished state as the default. Check current
   browser support before relying on it.
3. `IntersectionObserver` for a one-time class change.
4. The React motion library already installed (Motion: `useScroll`,
   `useTransform`, `whileInView`).
5. GSAP with ScrollTrigger: pinning with several beats, scrubbed timelines,
   horizontal pans, split text.
6. A smooth-scroll library (Lenis) only when the brief asks for that feel. It
   changes how the whole page scrolls, so it is a recorded decision.

A new animation dependency is the person's decision, asked with its cost.

## Feel

- Scrubbed motion is linear; scroll position is the easing. A short catch-up
  (about 0.5 to 1.4 s) softens it.
- Entrances ease out, without bounce. Load order: subject, headline, support,
  action.
- Movement stays small: offsets of a few dozen pixels, scale changes under
  about 10 percent, background slower than content, text near still.
- A triggered reveal plays once. A scrubbed change follows the scroll both ways.
- A preloader is a last resort: only when the first scene cannot render
  without assets, with a timeout, never to set a mood.
- A custom cursor or magnetic hover only when the person asks for it; off on
  touch.

## Floor

Each item ships or the scene does not.

- **Native scroll:** never intercept wheel or touch to change speed or
  direction outside an approved smooth-scroll layer, never trap, no
  page-level mandatory snap.
- **Reduced motion:** no pinning, scrubbing, parallax or smooth scroll; every
  state is readable in normal flow. The preference is re-read when it changes.
- **Content in the DOM** in reading order, visible without JavaScript; nothing
  starts hidden unless the script that reveals it is running.
- **Keyboard:** focus moves through pinned and horizontal sections and lands
  on screen; anchors still work.
- **Properties:** `transform` and `opacity`; `clip-path` and `filter` only on
  small elements and profiled. Never `width`, `height`, `top` or `left`.
- **Cleanup:** every trigger, observer, frame loop and smooth-scroll instance
  is removed on unmount and route change; nothing runs during server render.
- **Layout:** media has reserved space; positions are re-measured after fonts
  and images load; no `overflow: hidden` on an ancestor of a sticky element.

## Phone

- Decide the phone version on its own: usually stacked content with inline
  media and at most a simple reveal. Drop pinning when it stutters or eats
  the screen.
- Full-height sections use `svh`; `dvh` resizes content while the browser bars
  move.
- Touch targets at least 44 px; a swipe the page itself defines also has a
  button (WCAG 2.5.1).

## Verify on the rendered page

Scroll it down and back up, fast and slow; resize mid-scene; reload halfway
down; follow an anchor; tab through; turn on reduced motion; open a phone
width and throttle the CPU. Device emulation is only an approximation of a
phone, so report real-device behaviour as not verified unless a device was
used.
