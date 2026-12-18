# Ponytail-derived rules

These behavioral iron laws are adapted from DietrichGebert/ponytail `ponytail-audit` (MIT). They govern how work is done, not which skill to load.

## Rules

- **Audit order: correct, safe, holds under load, tested, fast, lean.** When reviewing any codebase or change, rank findings in this order: correctness (wrong result, crash, missed edge case), safety (security holes, data loss), scale (check-then-write races, O(n²) on big input), tests (risky logic with no failing test), speed (big slowdowns are problems, small wins are suggestions), lean (every extra line must be read, tested, fixed later).
- **Lean still matters.** Every extra line must be read, tested, and fixed later. Delete dead code, unused options, flags and config, speculative features. Reuse: two helpers doing the same thing — keep one, name the path. Stdlib/native: the standard library or platform already does it; a dependency doing what a few lines or the platform can do is suspect. YAGNI: interface with one implementation, factory with one product, wrapper that only passes calls through. Merge: near-copies that must change together. Split: one function or class doing several unrelated jobs.
- **One-shot report, changes nothing.** An audit is a report the user asked for — give it in full, changes nothing. Nothing found: state what the repo does, then "Healthy. Nothing to fix." and one line on what you checked.
- **Map first.** Before auditing, read the README, deploy and build config, dependency list, entry points, and tests. Trace the main flows end to end: where data comes in, what is stored, what goes out. For big repos, go deep where a mistake costs the most, not file by file. Say which parts you did not read.
- **Every finding has four parts:** what this is, the problem, the fix, and what happens if we skip it. Each one or two short sentences.
- **End with a verdict.** `Verdict:` one line: healthy, or what to fix first. `Lean: -<N> lines, -<M> dependencies possible.` when lean findings exist. `Not checked:` the parts you did not read or could not run.
