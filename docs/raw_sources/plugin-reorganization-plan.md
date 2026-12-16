> **Superseded (historical):** written before the 13-plugin layout (`registry`, `shared`, `ctpo` and others). Plugin names below may be old; see ARCHITECTURE.md and `plugins/registry/skills/registry/references/modules.md` for the current state.

# Plugin Reorganization Plan — Role-Based Structure

## Goal

Reorganize `96-toolkit` into plugins that mirror real company roles. Every skill carries the name of its plugin (`[plugin]-[skill]`; product skills prefixed `product-[role]-`), lives in exactly one plugin, and there are no symlinks or duplicates. Reviewer roles (eng-reviewer, ui-designer-reviewer) check that conventions are respected; PM and head-of-product impersonate all roles.

## Plugin directory structure

| Plugin | Real-world role | Folder |
|---|---|---|
| product | Product team (separate agents; PM impersonates all) | `plugins/agentic-manager-product/` |
| qa | Independent QA | `plugins/agentic-qa/` |
| platform | Platform / DevOps (release manager: promotion to prod, ship PRs, CI/CD) | `plugins/agentic-platform/` |
| dev-ex | DevEx | `plugins/dev-ex/` |
| prod-ops | Product Ops / SRE | `plugins/application/` |
| ctpo | Tech Lead / EM (org-wide orchestrator) | `plugins/ctpo/` |
| soft-skills | Soft skills (outside role hierarchy, every agent relies on them) | `plugins/soft-skills/` |
|| constitution | Cross-cutting infrastructure | `plugins/constitution/` |
||| librarian | Librarian (docs governance: raw_sources as source of truth, wiki curation reads from raw_sources) | `plugins/agentic-librarian/` |
||| admin-commands | User-only commands (`disable-model-invocation: true`) | `plugins/admin-commands/` |

Deleted or emptied: `orchestrator-review`, `orchestrator-plan` (replaced by `ctpo`), `product-code`, `product-ideate`, `product-design-ui`.

## Roles inside product

| Role | Agent file |
|---|---|
| ux-researcher | `plugins/agentic-manager-product/agents/ux-researcher.md` |
| ui-designer | `plugins/agentic-manager-product/agents/ui-designer.md` |
| ui-designer-reviewer | `plugins/agentic-manager-product/agents/ui-designer-reviewer.md` |
| eng | `plugins/agentic-manager-product/agents/eng.md` |
| eng-reviewer | `plugins/agentic-manager-product/agents/eng-reviewer.md` |
| head-of-product | `plugins/agentic-manager-product/agents/head-of-product.md` (impersonates ux-researcher, ui-designer, ui-designer-reviewer, eng, eng-reviewer) |

## Skill rename mapping

| From | To |
|---|---|
| product-idea-to-prd | product-ux-research-idea-to-prd |
| use-case-prd-to-tracker-work | product-ux-research-prd-to-tracker-work |
| create-tracker-issue | product-ux-research-create-tracker-issue |
| design-canvas-spec | agentic-manager-product-design-canvas-spec |
| ui-motion-rules | agentic-manager-product-design-ui-motion-rules |
| ui-prototype-design | agentic-manager-product-design-ui-prototype-design |
| user-journey-flow-design | agentic-manager-product-design-user-journey-flow-design |
| ux-rules | agentic-manager-product-design-ux-rules |
| design-critique-review | agentic-manager-product-design-reviewer-critique-review |
| coder-spec-driven | product-eng-coder-spec-driven |
| ddd-cqrs-backend | product-eng-ddd-cqrs-backend |
| serverless-backend | product-eng-serverless-backend |
| frontend-api-layer | product-eng-frontend-api-layer |
| react-component-rules | product-eng-react-component-rules |
| app-routing-rules | product-eng-app-routing-rules |
| typescript-rules | product-eng-typescript-rules |
| zod-schema-rules | product-eng-zod-schema-rules |
| coding-principles | product-eng-coding-principles |
| scaffold-backend-module | product-eng-scaffold-backend-module |
| extract-components | product-eng-extract-components |
| satellite-app-handoff | satellite-app-linking |
| ci-failure-fixing | ci-failure-fixing |
| preflight-checks | preflight-checks |
| pr-hygiene-gate | pr-hygiene-gate |
| convention-audit | product-eng-reviewer-convention-audit |
| frontend-load-speed | product-eng-reviewer-frontend-load-speed |
| debug-bug-fix-verification | debug-bug-fix-verification |
| test-architecture-rules | test-architecture-rules |
| test-suite-audit | test-suite-audit |
| ship | ship |
| promote | promote |
| git-flow-release | git-flow-release |
| backport | backport |
| retarget-branch | retarget-branch |
| persisted-schema-migration | persisted-schema-migration |
| sst-stage-ops | sst-stage-ops |
| add-rule | domain-dev-ex-add-skills-to-organization |
| find-enforcement-opportunities | domain-dev-ex-find-enforcement-opportunities |
| add-skills-to-organization | domain-dev-ex-add-skills-to-organization |
| session-prompt-audit | domain-dev-ex-session-prompt-audit |
| monorepo-health-check | monorepo-health-check |
| domain-dev-ex-declutter-cleanup | domain-dev-ex-declutter-cleanup |
| analytics-tracking-audit | analytics-tracking-audit |
| hotfix | hotfix |
| use-case-prod-error-triage | use-case-prod-error-triage |
| use-case-nonprod-error-triage | use-case-nonprod-error-triage |
| triage-dependabot | use-case-triage-dependabot |
| use-case-write-support-articles | use-case-write-support-articles |
| orchestrator-playbook-steps | ctpo-manager-playbook |
| orchestrator-sync-personal | ctpo-manager-onboard |
| skill-policy-exec-refactor | dev-ex-skill-policy-exec-refactor |
| soft-skills-repo-concepts | constitution |
| agent-behavior-rules | constitution-agent-behavior-rules |
| engineer-roles | constitution-engineer-roles |
| superpowers-stand-ins | constitution-superpowers-stand-ins |

`command-to-skill-alias` stays in `dev-ex` (not renamed).

## What to touch per skill rename

1. `git mv` the skill directory to its new name.
2. Patch `SKILL.md` frontmatter `name:` field to the new name.
3. Patch `description:` line to reflect the new plugin/role.
4. Update all internal references to the old skill name (`references/`, alias files under `plugins/admin-commands/commands/`, agent files that reference the skill).

## Global files updated

- `.claude-plugin/marketplace.json` — plugin list and descriptions
- `scripts/create_manifests.py` — plugin entries (regenerates `plugins/*/.claude-plugin/plugin.json`)
- `tests/lib.sh` — `SKILL_PLUGINS` array
- `docs/raw_sources/plugin-reorganization-plan.md` — this file (skill → plugin mapping table)
- `docs/raw_sources/skills.md` — skill phase groups and role annotations; every skill name listed
- Agent files — `plugins/ctpo/agents/ctpo.md` (was `orchestrator-plan.md`), new `plugins/agentic-manager-product/agents/{ux-researcher,ui-designer,ui-designer-reviewer,eng,eng-reviewer,head-of-product}.md`
- Shared-command alias files under `plugins/admin-commands/commands/`

## Verification

Run `bash tests/run.sh` — only pre-existing failures allowed (`coder-build` name mismatch, `BIOME` unbound). No new failures.

## Constraint verification

- [x] No symlinks
- [x] No duplication — each skill in exactly one plugin
- [x] Reviewer checks conventions are respected (eng-reviewer: convention audit + frontend load speed; ui-designer-reviewer: ui-designer critique)
- [x] PM and head-of-product impersonate all product roles

---

## Plugin navigation

## Plugin: `product-research`

**6 skill(s):**

- [`create-tracker-issue`](skills/create-tracker-issue/)
- [`email-practices`](skills/email-practices/)
- [`init-product-context`](skills/init-product-context/)
- [`plg`](skills/plg/)
- [`reviewing`](skills/reviewing/)
- [`site-ui-refresh`](skills/site-ui-refresh/)

