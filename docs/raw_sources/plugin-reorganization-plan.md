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
| issue-tracker-creating | product-ux-research-create-tracker-issue |
| design-canvas-spec | agentic-manager-product-design-canvas-spec |
| ui-motion-rules | agentic-manager-product-design-ui-motion-rules |
| prototype-designing | agentic-manager-product-design-ui-prototype-design |
| journey-flow-designing | agentic-manager-product-design-user-journey-flow-design |
| ux-rules | agentic-manager-product-design-ux-rules |
| design-critique-review | agentic-manager-product-design-reviewer-critique-review |
| spec-driven-coding | spec-driven-coding |
| ddd-cqrs-rules | ddd-cqrs-rules |
| serverless-rules | serverless-rules |
| frontend-api-rules | frontend-api-rules |
| react-component-rules | react-component-rules |
| app-routing-rules | app-routing-rules |
| typescript-rules | typescript-rules |
| zod-schema-rules | zod-schema-rules |
| principles-coding | principles-coding |
| scaffold-backend-module | product-eng-scaffold-backend-module |
| extract-components | extract-components |
| satellite-app-handoff | satellite-app-linking |
| ci-failure-fixing | ci-failure-fixing |
| use-case-checks-preflight | use-case-checks-preflight |
| pr-hygiene-gating | pr-hygiene-gating |
| convention-audit | convention-auditing |
| frontend-load-speed | load-speed-reviewing |
| verification-bug-fixing | verification-bug-fixing |
| test-architecture-rules | test-architecture-rules |
| test-suite-auditing | test-suite-auditing |
| ship | ship |
| promote | promote |
| releases-releasing | releases-releasing |
| backport | backport |
| retarget-branch | retarget-branch |
| migration-schema-persisting | migration-schema-persisting |
| sst-stage-operating | sst-stage-operating |
| add-rule | skills-organization-adding |
| enforcement-opportunities-finding | enforcement-opportunities-finding |
| skills-organization-adding | skills-organization-adding |
| prompt-auditing | prompt-auditing |
| monorepo-health-check | monorepo-health-check |
| declutter-cleanup | declutter-cleanup |
| analytics-tracking-auditing | analytics-tracking-auditing |
| hotfix | hotfix |
| use-case-triage-sentry-prod | use-case-triage-sentry-prod |
| use-case-triage-sentry-nonprod | use-case-triage-sentry-nonprod |
| triage-dependabot | use-case-triage-dependabot |
| use-case-write-support-articles | use-case-write-support-articles |
| orchestrator-playbook-steps | ctpo-manager-playbook |
| orchestrator-sync-personal | ctpo-manager-onboard |
| skill-policy-exec-refactor | dev-ex-skill-policy-exec-refactor |
| soft-skills-repo-concepts | constitution |
| agent-behavior-rules | constitution-agent-behavior-rules |
| engineer-roles | constitution-engineer-roles |
| superpowers-stand-ins | constitution-superpowers-stand-ins |

`command-skill-aliasing` stays in `dev-ex` (not renamed).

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

- [`issue-tracker-creating`](skills/issue-tracker-creating/)
- [`practices-emailing`](skills/practices-emailing/)
- [`init-product-context`](skills/init-product-context/)
- [`plg-generating`](skills/plg-generating/)
- [`reviewing`](skills/prd-reviewing/)
- [`use-case-refresh-site-ui`](skills/use-case-refresh-site-ui/)

