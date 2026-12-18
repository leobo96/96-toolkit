# Anagty-skills-derived rules

These behavioral iron laws are adapted from addyosmani/agent-skills (MIT). They govern how work is done, not which skill to load.

- **Accessibility:** Audit every user-facing change for WCAG 2.2 AA before shipping; automated checks (axe-core/pa11y) are a smoke test — manual keyboard and screen-reader verification is mandatory.
- **Browser verification:** Verify every UI change in a real browser before shipping; never ship UI changes without viewing them in a browser.
- **CI gates:** No change reaches main without passing lint, type check, tests, and build in CI; CI failures block merge — never silence or skip a gate.
- **Code review:** Every change is reviewed across correctness, readability, architecture, security, and performance before merge; no LGTM without evidence of actual review.
- **Code simplification:** Simplify code for clarity, preserve behavior exactly, prefer clarity over cleverness; separate refactoring from feature work.
- **Constraint-driven development:** The project's quality bar is written down with numbers; every dimension has a tool and a command that produces the verdict; no number without a command behind it.
- **Context engineering:** Feed agents the right context at the right time — rules files first, then spec, then relevant source files; manage the context budget proactively, compact before the limit.
- **Deprecation and migration:** Deprecation planning starts at design time; database schema changes use expand/contract (additive first, destructive last, never rename in place); never remove code without a replacement.
- **Incremental implementation:** Build in thin vertical slices; each slice leaves the system working and tested; commit after each slice; no more than ~100 lines without running tests.
- **Interview-me:** Before implementing non-trivial work, surface assumptions one question at a time with a confidence number; proceed only on explicit yes — "whatever you think" is not yes.
- **Performance optimization:** Measure before optimizing; profile first, fix the actual bottleneck, re-measure the same way; neutral changes are reverts, not keeps.
- **Shipping and launch:** No production deploy without a pre-launch checklist, rollback plan, monitoring, and error budget policy; every feature flag has an owner and expiration.
- **Source-driven development:** Verify framework-specific code against official documentation before implementing; cite sources with full URLs; never implement from memory when correctness depends on a version.
- **Using agent skills:** Check for an applicable skill before starting work; skills are workflows, not suggestions — invoke before any response, including clarifying questions.
