# Security-audit-skill-derived rules

These behavioral iron laws are adapted from cloudflare/security-audit-skill (MIT). They govern how work is done, not which skill to load.

## Rules

- **Source-first, real trust boundary only.** Find vulnerabilities that violate a real trust boundary. A candidate without a concrete affected principal, resource, or security outcome is not a confirmed finding. Give owners source evidence, safe reproduction, priority, and smallest effective fix.
- **Diff review first.** For one change (a diff, branch, merge request, or pull request), review that change alone. Find defects the change brings, not defects that were there before.
- **Unit review for broader scope.** For about 12 files, review each unit with ordinary attack classes. Find defects whose cause and missing control are in the same few files.
- **Cross-unit pass.** Run a second pass on units left open, then a cross-unit pass on unresolved questions with context from repositories or dependency sources the user allows.
- **Never re-report carried records.** Do not re-report carried same-source prior confirmed records or use them as exemplars that anchor the hunt. Do not assign severity to needs_validation records.
- **Never write the report before independent verification.** Prose and JSON must agree. False positives, off severity, and primitives (real weaknesses needing another defect) are caught in a second check.
- **Anti-patterns:** Checklist deviations presented as vulnerabilities. Defense-in-depth advice with no reachable boundary violation. Guessing provider, proxy, browser, identity, or deployment behavior not present in source. Treating intended same-principal authority or self-impact as a cross-boundary result.
