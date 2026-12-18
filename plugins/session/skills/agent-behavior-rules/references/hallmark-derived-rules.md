# Hallmark-derived rules

These behavioral iron laws are adapted from Nutlope/hallmark (MIT). They govern how work is done, not which skill to load.

## Rules

- **The floor binds every output.** These rules are not waivable:
  - Every colour and every font goes through a token declared at `:root` (or a declared theme block). No literal colour or `font-family` past the token block.
  - Never `transition: all`. Never animate `width`, `height`, `top` or `left`.
  - Never one italic word inside a roman heading.
  - `overflow-x: clip` on both `html` and `body`. Never `hidden`, never `100vw`.
  - Image-bearing grid tracks use `minmax(0, 1fr)`; display heads carry `overflow-wrap: break-word; min-width: 0`.
  - Every interactive element has `:focus-visible`, appearing instantly.
  - Every animation has a `prefers-reduced-motion: reduce` fallback, and content is visible with scripting off.
  - Never an invented metric, testimonial, logo wall or case-study count.
  - Never an eyebrow, and never a label in tracked capitals or small caps.
  - Never middle-dot-joined meta strings, arrows glued to link text, or decorative status dots.
  - Never a purple-to-blue gradient, a card inside a card, an emoji as an icon, or a hand-drawn browser or OS window.
  - The hero's headline, one sentence and primary action are all visible at 1280 x 800 without scrolling.
  - About 80 words on any one screen; the hero's text is the headline, one sentence and its actions.
  - The container is capped and centred: at 1920 the gutters grow, the measure and the grids do not.
- **One idea per screen.** Above the floor the page is yours: you are a capable designer.
- **Pre-flight: read the project before asking anything.**
- **Never delete a route or a component tree without a file-level plan the user approved.**
