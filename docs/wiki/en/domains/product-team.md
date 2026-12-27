# Product team

## Product team

# Companions and prerequisites

## Prerequisites
`scripts/setup/prereqs/manifest.json` lists each util with a content-grep detector. At SessionStart the plugin reports what the repo lacks; when an edit relies on a missing one a PostToolUse gate tells Claude to create it first (once per session per id). The `scripts/setup/setup.py` tool installs from `scripts/setup/prereqs/templates/<id>/` after one confirmation. `scripts/setup/prereqs/INVENTORY.md` documents where to place each, how to implement it, a usage example, and how to verify it.

Per-repo overrides: `.claude/prereqs.json` → `{ "<id>": { "path": "...", "ignore": true } }`.


---

## Plugin: `product-research`

**13 skill(s):**

- [`cycle-planning`](skills/cycle-planning.md)
- [`feature-evidence-gathering`](skills/feature-evidence-gathering.md)
- [`issue-tracker-creating`](skills/issue-tracker-creating.md)
- [`plan-braining`](skills/plan-braining.md)
- [`plg-generating`](skills/plg-generating.md)
- [`pm-reviewer-agent-soul`](skills/pm-reviewer-agent-soul.md)
- [`practices-emailing`](skills/practices-emailing.md)
- [`prd-reviewing`](skills/prd-reviewing.md)
- [`prd-work-planning`](skills/prd-work-planning.md)
- [`product-context-initializing`](skills/product-context-initializing.md)
- [`product-discovering`](skills/product-discovering.md)
- [`product-researcher-agent-soul`](skills/product-researcher-agent-soul.md)
- [`redesign-briefing`](skills/redesign-briefing.md)
