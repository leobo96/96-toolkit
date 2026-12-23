# Scroll recipes

Starting points for the rungs in `immersive-scroll.md`. Confirm APIs against
current library docs before writing project code.

## One gate for every recipe

Scenes run only on wide screens without reduced motion. CSS and script use the
same query, and the script follows changes to it. The hook below is what the
Motion recipe calls.

```ts
const SCENE = "(prefers-reduced-motion: no-preference) and (min-width: 48rem)";

function useScene() {
  return useSyncExternalStore(
    (notify) => {
      const query = window.matchMedia(SCENE);
      query.addEventListener("change", notify);
      return () => query.removeEventListener("change", notify);
    },
    () => window.matchMedia(SCENE).matches,
    () => false, // server: static page
  );
}
```

## CSS view timeline

For a beat inside the page's one scene, not for sections entering the page. The
finished state is the default, so unsupported browsers lose only motion. The
range ends at `entry 100%`, which every element can reach, and the change
follows the scroll both ways.

```css
@supports (animation-timeline: view()) {
  @media (prefers-reduced-motion: no-preference) and (min-width: 48rem) {
    .scene .beat {
      animation: beat-in linear both;
      animation-timeline: view();
      animation-range: entry 0% entry 100%;
    }
    @keyframes beat-in {
      from { opacity: 0.3; transform: translateY(1.5rem); }
    }
  }
}
```

Under a sticky header, offset `top` and the scene height by its height. Write
these rules in the project's own styling system and tokens.

## Motion (React)

```tsx
import { useRef, useSyncExternalStore } from "react";
import { motion, useScroll, useTransform } from "motion/react";

function Scene() {
  const ref = useRef<HTMLDivElement>(null);
  const active = useScene();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);
  return (
    <div ref={ref} className="scene-track">
      <div className="scene-sticky">
        <motion.img style={{ scale: active ? scale : 1 }} src="/subject.webp" alt="..." />
      </div>
    </div>
  );
}
```

The classes are always set; CSS decides whether they do anything, so server and
client markup match.

```css
@media (prefers-reduced-motion: no-preference) and (min-width: 48rem) {
  .scene-track { height: 250svh; }
  .scene-sticky { position: sticky; top: 0; height: 100svh; }
}
```

## GSAP ScrollTrigger (React)

`matchMedia` applies the same gate and reverts what it created when the query
stops matching. `useGSAP` reverts on unmount. Beats are stacked only once the
script has marked the scene, so without JavaScript they read one after the
other. Links and buttons stay outside the stacked beats: a faded beat still
takes clicks and focus.

```tsx
import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

function Scene() {
  const root = useRef<HTMLElement>(null);
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference) and (min-width: 48rem)", () => {
      const scene = root.current!;
      scene.dataset.scene = "on"; // stack first, then measure
      gsap
        .timeline({
          scrollTrigger: { trigger: root.current, start: "top top", end: "+=200%", pin: true, scrub: true },
          defaults: { ease: "none" },
        })
        .to("[data-beat='1']", { opacity: 0 })
        .from("[data-beat='2']", { opacity: 0, y: 32 }, "<"); // crossfade: no empty frame
      return () => delete scene.dataset.scene;
    });
  }, { scope: root });

  return (
    <section ref={root}>
      <div className="stage">
        <div data-beat="1">...</div>
        <div data-beat="2">...</div>
      </div>
    </section>
  );
}
```

```css
[data-scene="on"] .stage { display: grid; min-height: 100svh; }
[data-scene="on"] .stage > * { grid-area: 1 / 1; }
```

- Put `scrollTrigger` on the timeline, never on a tween inside it.
- Animate children of the pinned element, not the element itself.
- Use `scrub` or `toggleActions`, not both.
- Create triggers in page order, or set `refreshPriority`.
- Call `ScrollTrigger.refresh()` after fonts, images or content change layout.
- Horizontal pan: the moving tween needs `ease: "none"`.
- Split text after `document.fonts.ready`, and revert the split on cleanup.
- Remove `markers` before shipping.

## Lenis with ScrollTrigger

Only with a recorded decision. One loop drives both, and it is not created
under reduced motion.

```tsx
import { useEffect } from "react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

function useSmoothScroll() {
  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const lenis = new Lenis({ anchors: true }); // without it, #links stop working
      lenis.on("scroll", ScrollTrigger.update);
      const tick = (time: number) => lenis.raf(time * 1000); // ticker is in seconds
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
      return () => {
        gsap.ticker.remove(tick);
        gsap.ticker.lagSmoothing(500, 33); // restore the global default
        lenis.destroy();
      };
    });
    return () => mm.revert();
  }, []);
}
```

- No second `requestAnimationFrame` loop for Lenis.
- Check that `#` links and the skip link still move the page.
- Mark nested scroll areas with `data-lenis-prevent`.

| Symptom | Likely cause |
|---|---|
| jitter | two loops driving Lenis |
| triggers drift | `ScrollTrigger.update` not subscribed, or no refresh after layout change |
| scroll feels stuck | missing `* 1000` |
| worse after each route change | no cleanup |
