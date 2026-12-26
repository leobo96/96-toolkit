# Companions and prerequisites

## Prerequisites
`scripts/setup/prereqs/manifest.json` lists each util with a content-grep detector. At SessionStart the plugin reports what the repo lacks; when an edit relies on a missing one a PostToolUse gate tells Claude to create it first (once per session per id). The `scripts/setup/setup.py` tool installs from `scripts/setup/prereqs/templates/<id>/` after one confirmation. `scripts/setup/prereqs/INVENTORY.md` documents where to place each, how to implement it, a usage example, and how to verify it.

Per-repo overrides: `.claude/prereqs.json` → `{ "<id>": { "path": "...", "ignore": true } }`.

---

## Plugin navigation

## Plugin: `product-research`

**6 skill(s):**

- [`issue-tracker-creating`](skills/issue-tracker-creating/)
- [`practices-emailing`](skills/practices-emailing/)
- [`init-product-context`](skills/init-product-context/)
- [`plg-generating`](skills/plg-generating/)
- [`reviewing`](skills/prd-reviewing/)
- [`use-case-refresh-site-ui`](skills/use-case-refresh-site-ui/)

