# Emil Kowalski skills-derived rules

These behavioral iron laws are adapted from emilkowalski/skills (MIT), especially animation-performance. They govern web motion performance — how animation work is done, not which skill to load.

## Rules

- **Transform and opacity by default.** Animate `transform` and `opacity` only; anything else needs a reason. If a cheaper property produces the same visual, use it even when the expensive one "seems fine."
- **Name the cause before changing code.** Every fix must name which cause it addresses. "Added `will-change`, seems smoother" is not a diagnosis. Avoid blanket `transition: all` — list exact properties.
- **Never conclude "it's fine" from a fast machine.** The bar is a mid-range phone; on a 120Hz screen the frame budget is half what desktop suggests. Verify findings from code or need a real device recording.
- **Two failure modes:** (1) "It's smooth on my machine" — fast laptops hide problems; (2) Sprinkling `will-change` and calling it fixed — it's the last step, not the first. Most jank is the wrong property or a busy main thread.
- **Hardware acceleration is granted by the browser; property choice is yours.** Spend effort on which properties you animate, not on forcing GPU layers.
- **Symptom → cause mapping:**
  - Animation stutters → animate `transform`/`opacity`, not `width`/`height`/`top`/`margin`
  - Choppy shadow animation → `filter: drop-shadow()` (composited in Chrome)
  - Jank during navigation/loading → move animation to CSS or WAAPI (off main thread)
  - Motion `x`/`y` drops frames → upgrade Motion to 14.2+, or animate full `transform` string
  - Hand-rolled React animation drops frames → write to `ref.current.style`, not state
- **Diagnose before optimizing:** Check React re-renders per frame, inherited CSS variables, too many nodes animating at once, animated CSS variables, `blur()` above 20px. Only then add `will-change: transform`.
- **Confirm with recordings:** DevTools Performance panel for dropped frames and long tasks; Animations panel to slow motion down. Profile on a real mid-range phone over remote debugging.
- **Report findings by cost:** Layout before paint, busy-main-thread before idle. Order: `[Element]` → Cause → Before → After → Verified (from code / needs device recording).
- **Stop after reporting.** Apply fixes only when asked.
