# Product team

## Product team

# Companions and prerequisites

## Superpowers: recommended companion, with fallback
The leo plugins work with the `superpowers` plugin but does not require it. Install it for the full workflow: `claude plugin install superpowers@claude-plugins-official`.

- **Why not a manifest dependency:** `plugin.json` `dependencies` are always hard. A hard dependency would disable the 96 Toolkit plugins whenever `superpowers` is off, and the fallback would never run.
- **With superpowers:** its skills (brainstorming, writing-plans, TDD, debugging, review, ...) are used, under the user's rules (5-bullet plan and "go" gate, no per-task typecheck, coders never create worktrees, consent only for shared branches).
- **Without it:** `shared-superpowers-stand-ins` maps each superpowers skill to a stand-in: `spec-driven-coding`, `verification-bug-fixing`, `agent-behavior-rules`, `releases-releasing`, or a compact section in the fallback skill itself (plan-braining, plan, subagent and inline execution, request and receive review, finish a branch, write a skill).
- **Adding a 96 Toolkit skill that overlaps a superpowers one:** add a row to the coverage map in `plugins/common/skills/shared-superpowers-stand-ins/SKILL.md`.


## Prerequisites
`scripts/setup/prereqs/manifest.json` lists each util with a content-grep detector. At SessionStart the plugin reports what the repo lacks; when an edit relies on a missing one a PostToolUse gate tells Claude to create it first (once per session per id). The `scripts/setup/setup.py` tool installs from `scripts/setup/prereqs/templates/<id>/` after one confirmation. `scripts/setup/prereqs/INVENTORY.md` documents where to place each, how to implement it, a usage example, and how to verify it.

Per-repo overrides: `.claude/prereqs.json` → `{ "<id>": { "path": "...", "ignore": true } }`.


---

## Plugin: `product-research`

**12 skill(s):**

- [`issue-tracker-creating`](skills/issue-tracker-creating.md)
- [`practices-emailing`](skills/practices-emailing.md)
- [`init-product-context`](skills/init-product-context.md)
- [`plg-generating`](skills/plg-generating.md)
- [`pm-reviewer-agent-soul`](skills/pm-reviewer-agent-soul.md)
- [`prd-reviewing`](skills/prd-reviewing.md)
- [`use-case-refresh-site-ui`](skills/use-case-refresh-site-ui.md)
- [`use-case-idea-to-prd`](skills/use-case-idea-to-prd.md)
- [`use-case-plan-my-cycle`](skills/use-case-plan-my-cycle.md)
- [`use-case-prd-to-tracker-work`](skills/use-case-prd-to-tracker-work.md)
- [`use-case-product-flow-coordination`](skills/use-case-product-flow-coordination.md)
- [`ux-researcher-agent-soul`](skills/ux-researcher-agent-soul.md)
