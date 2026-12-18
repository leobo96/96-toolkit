# Archify-tuning-derived rules

These behavioral iron laws are adapted from tt-a1i/archify `.agents/skills/archify-tuning` (MIT). They govern diagram and visual authoring quality — how to assess and improve generated artifacts — not which skill to load.

## Rules

- **Keep the priority order:** accurate → readable/attractive → efficient.
  1. **Accurate:** Facts, relationships, directions, conditions, ownership, and sources match the system.
  2. **Readable and attractive:** A clear reading path, distinguishable connections, legible text, balanced composition.
  3. **Efficient:** Short complete delivery time, few failed repairs, little repeated work.
- **Tests and validators serve the outcomes.** A passing check does not establish a good diagram; a failing check can expose an unsuitable rule. Judge the artifact and authoring experience before choosing what to change.
- **Protect source facts and supported user behavior.** First drafts can be wrong — retain originals and record source-backed corrections or additions. Counts of deleted elements flag a semantic review; they do not decide whether an edit is correct.
- **Assess design strategies in context.** Treat spacing, preferred direction, bend counts, and single-screen fit as design strategies to assess in context. An extra bend or readable scrolling can improve the whole diagram. Preserve explicit geometry and supported contracts unless an agreed change covers them.
- **Before repairing a failed check:** Identify the user harm it is meant to prevent and whether that harm is present. For an unsuitable rule, revise its scope, threshold, or severity; update or retire obsolete tests with rationale and before/after evidence. Keep the original failure visible — changing an expected value alone proves no benefit.
- **Diagnostics and browser checks should agree** where they measure the same requirement; state different scopes elsewhere. Neither is an unquestionable oracle. Taste that cannot be judged reliably can remain advice or visual review instead of a hard failure.
- **Measures:** Track outcome accuracy (source audit + screenshots), complete elapsed time / failed repairs / repeated work (timed trace), first-draft quality, and regression pass/fail on fixed inputs. Separate machine pass from visual acceptance.
- **Keep authoring guidance concise and reachable.** Avoid accumulating advice that has no observed benefit.
