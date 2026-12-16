# Icons — CSS implementation

Implements the icon tokens the visual designer defines in `design.md`. Icons are **design tokens**, not markup: each icon lives once as a `--icon-*` custom property on `:root` holding an `(url)` value, and is injected into the page through CSS (`mask` on `::before`/`::after`) rather than inline SVG.

All CSS below is written as plain CSS for clarity. When implementing, match the project's existing styling system (Tailwind, CSS Modules, styled-components, vanilla-extract, etc.) rather than imposing a new one.

## 1. Register icon tokens

Define each icon once on `:root`. Embed small SVGs as data URLs for performance; use root-relative URLs for remote SVGs (relative URLs resolve against the stylesheet that uses the icon, which breaks across project structures).

```css
:root {
  /* Embedded, for performance */
  --icon-trash: url("data:image/svg+xml,<svg viewBox='0 0 448 512' xmlns='http://www.w3.org/2000/svg'><path d=\"…\"></svg>");

  /* Remote SVGs: root-relative URLs only */
  --icon-link-external: url("/assets/icons/link-external.svg");
}
```

Register each icon property so computed values are absolute URLs and so overrides reset cleanly:

```css
@property --icon-start {
  syntax: "<url> |  | none";
  inherits: true;
  initial-value: none;
}
@property --icon-end {
  syntax: "<url> |  | none";
  inherits: true;
  initial-value: none;
}
```

The syntax must start with `<url>` for relative-URL resolution to work across browsers (see "Remote icons" below). Register once per location (`--icon-start`, `--icon-end`, `--icon-marker`, …); reuse the same registration for every icon that feeds it.

## 2. Render icons through pseudo-elements

Inject the icon as a `mask` on an empty `1em` square painted with `currentColor`. Restrict it to elements that actually set an icon location property so every descendant doesn't sprout an icon:

```css
@container style(--icon-start) {
  ::before {
    --icon-start: inherit;
    content: "" / var(--icon-style-alt, "");
    display: inline-block;
    overflow: hidden;
    vertical-align: calc(
      0.5cap - var(--icon-style-size, 1em) / 2 + var(--icon-style-voffset, -0.02em)
    );
    width: var(--icon-style-size, 1em);
    height: var(--icon-style-size, 1em);
    margin-inline-end: var(--icon-style-spacing, 0.3em);
    background-color: var(--icon-style-color, currentColor);
    mask: var(--icon-start) no-repeat center / contain;
    pointer-events: none;
    flex: none;
    forced-color-adjust: none;
  }
}
```

Mirror for `--icon-end` / `::after` (swap `margin-inline-end` → `margin-inline-start`) and any additional locations (`--icon-marker` → `::marker`).

## 3. Wire components to the icon system

Components redirect their `--icon` to a location property, so consumers set one property and defaults live in CSS:

```css
button {
  :where(&) {
    /* Redirect --icon to the start location on the button itself */
    --icon-start: var(--icon);
  }

  &:hover {
    --icon-start: var(--icon-hover, var(--icon));
  }

  &.danger {
    --icon: var(--icon-trash-outlined);

    &:hover {
      --icon: var(--icon-trash);
    }
  }
}
```

Usage:

```html
<button>No icon</button>
<button style="--icon: var(--icon-github)">One-off icon</button>
<button class="danger">Default icon</button>
<button style="--icon: var(--icon-github); --icon-hover: var(--icon-link-external)">
  GitHub to link
</button>
```

For ad hoc standalone icons where a CSS rule would be more work than inline HTML:

```html
<i class="icon" style="--icon: var(--icon-trash)"></i>
```

## 4. Safari workarounds

Two WebKit bugs require CSS-only workarounds. Both ship to all browsers (they are harmless elsewhere), scoped to Safari via `@supports` so they don't bloat other engines.

Bug #301609 — icons don't paint until the user interacts:

```css
@keyframes webkit-301609 {}

@supports ((-webkit-nbsp-mode: normal) or (-webkit-touch-callout: none) or (font: -apple-system-body)) and (content-visibility: auto) {
  @layer webkit-301609-fix {
    ::before, ::after {
      animation: webkit-301609 0s;
    }
  }
}
```

Bug #325900 — `inherit` on non-inherited registered properties is unreliable when an icon changes on hover:

```css
@supports ((-webkit-nbsp-mode: normal) or (-webkit-touch-callout: none) or (font: -apple-system-body)) and (content-visibility: auto) {
  @property --icon-start {
    syntax: "<url> |  | none";
    inherits: true;
  }

  @layer webkit-325900-fix {
    @container style(--icon-start) {
      * {
        --icon-start: initial;
      }
    }
  }
}
```

The layer means any unlayered declaration wins over the descendant reset.

## 5. Remote icons and URLs

Relative URLs inside `url()` resolve against the stylesheet that **uses** the icon, not the one that defines it — use root-relative URLs (`/assets/icons/…`). Registered properties are supposed to make `initial-value` URLs absolute, but in practice only Firefox handles `initial-value` correctly; Safari and Chrome resolve against the document. So keep icons declared on `:root`, and only use `syntax: "<url> | …"` registrations. Each icon ends up declared in two places (registration + `:root` value); beyond a dozen icons, generate these from a build step rather than by hand.

## 6. What this technique can and can't do

**Works:** monochrome icons (varied opacity fine), color follows `currentColor`, reactive icon swaps on hover/focus/dark mode/print/RTL/container queries, entire icon sets swapped per section without touching markup, accessible alt text via `content: "" / var(--icon-style-alt)`.

**Needs a workaround / limit:** multi-color icons — stack masks on the element and its pseudo-elements (up to three colors from one element); full-color icons/emojis — use as `background-image` instead of a mask; textual icons — set directly on `content`.

**Still needs inline SVG:** arbitrary animation (morphing, drawing a checkmark, hamburger → close). Predefined animations are a separate, upcoming technique — don't force the mask system to do them.

## When to reach for inline SVG instead

- The icon must morph, change shape, or be driven by user input.
- The icon needs per-path styling (multi-color beyond stacked masks).
- You need to animate the icon's geometry.

Otherwise the CSS token system is the default: it's more flexible, more maintainable, and keeps icon decisions out of markup.
