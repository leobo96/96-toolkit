---
name: leo-repo-ui-design-design-system-decision-map
description: Use when building the decision map — contracts indexed by job ("Use | Instead"), regenerated from contracts, never hand-edited.
user-invocable: false
---
# Decision map

Holds each contract's "use for" lines, sorted by job. Built from contracts each time they change.

## Output shape

`decision-map.md` with a table: The job | Use | Instead.

## Rules

- Built from each contract's "use for" lines — regenerated when contracts change
- Nobody edits the map by hand; the map and contracts always agree
