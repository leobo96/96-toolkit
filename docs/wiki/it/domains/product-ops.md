> **Superseded (historical):** written before the 13-plugin layout (`leo-registry`, `leo-shared`, `leo-ctpo` and others). Plugin names below may be old; see ARCHITECTURE.md and `plugins/leo-registry/skills/leo-registry/references/modules.md` for the current state.

# Plugin Reorganization Plan — Role-Based Structure

## Goal

Reorganize `leo-agent-plugins` into plugins that mirror real company roles. Every skill carries the name of its plugin (`leo-[plugin]-[skill]`; product skills prefixed `leo-product-[role]-`), lives in exactly one plugin, and there are no symlinks or duplicates. Reviewer roles (leo-eng-reviewer, leo-ui-designer-reviewer) check that conventions are respected; PM and leo-head-of-product impersonate all roles.

## Plugin directory structure

| Plugin | Real-world role | Folder |
|---|---|---|
| leo-product | Product team (separate agents; PM impersonates all) | `plugins/leo-agentic-manager-product/` |
| leo-qa | Independent QA | `plugins/leo-agentic-qa/` |
| leo-platform | Platform / DevOps (release manager: promotion to prod, ship PRs, CI/CD) | `plugins/leo-agentic-platform/` |
| leo-dev-ex | DevEx | `plugins/leo-domain-dev-ex/` |
| leo-prod-ops | Product Ops / SRE | `plugins/leo-application/` |
| leo-ctpo | Tech Lead / EM (org-wide orchestrator) | `plugins/leo-ctpo/` |
| leo-soft-skills | Soft skills (outside role hierarchy, every agent relies on them) | `plugins/leo-soft-skills/` |
|| leo-constitution | Cross-cutting infrastructure | `plugins/leo-constitution/` |
||| leo-librarian | Librarian (docs governance: raw_sources as source of truth, wiki curation reads from raw_sources) | `plugins/leo-agentic-librarian/` |
||| leo-admin-commands | User-only commands (`disable-model-invocation: true`) | `plugins/leo-admin-commands/` |

Deleted or emptied: `leo-orchestrator-review`, `leo-orchestrator-plan` (replaced by `leo-ctpo`), `leo-product-code`, `leo-product-ideate`, `leo-product-design-ui`.

## Roles inside leo-product

| Role | Agent file |
|---|---|
| leo-ux-researcher | `plugins/leo-agentic-manager-product/agents/leo-ux-researcher.md` |
| leo-ui-designer | `plugins/leo-agentic-manager-product/agents/leo-ui-designer.md` |
| leo-ui-designer-reviewer | `plugins/leo-agentic-manager-product/agents/leo-ui-designer-reviewer.md` |
| leo-eng | `plugins/leo-agentic-manager-product/agents/leo-eng.md` |
| leo-eng-reviewer | `plugins/leo-agentic-manager-product/agents/leo-eng-reviewer.md` |
| leo-head-of-product | `plugins/leo-agentic-manager-product/agents/leo-head-of-product.md` (impersonates leo-ux-researcher, leo-ui-designer, leo-ui-designer-reviewer, leo-eng, leo-eng-reviewer) |

## Skill rename mapping

| From | To |
|---|---|
| leo-product-idea-to-prd | leo-product-ux-research-idea-to-prd |
| leo-use-case-prd-to-tracker-work | leo-product-ux-research-prd-to-tracker-work |
| leo-create-tracker-issue | leo-product-ux-research-create-tracker-issue |
| leo-leo-design-canvas-spec | leo-agentic-manager-product-design-canvas-spec |
| leo-ui-motion-rules | leo-agentic-manager-product-design-ui-motion-rules |
| leo-ui-prototype-leo-design | leo-agentic-manager-product-design-ui-prototype-design |
| leo-user-journey-flow-leo-design | leo-agentic-manager-product-design-user-journey-flow-design |
| leo-ux-rules | leo-agentic-manager-product-design-ux-rules |
| leo-leo-design-critique-review | leo-agentic-manager-product-design-reviewer-critique-review |
| leo-coder-spec-driven | leo-product-eng-coder-spec-driven |
| leo-ddd-cqrs-backend | leo-product-eng-ddd-cqrs-backend |
| leo-serverless-backend | leo-product-eng-serverless-backend |
| leo-frontend-api-layer | leo-product-eng-frontend-api-layer |
| leo-react-component-rules | leo-product-eng-react-component-rules |
| leo-app-routing-rules | leo-product-eng-app-routing-rules |
| leo-typescript-rules | leo-product-eng-typescript-rules |
| leo-zod-schema-rules | leo-product-eng-zod-schema-rules |
| leo-coding-principles | leo-product-eng-coding-principles |
| leo-scaffold-backend-module | leo-product-eng-scaffold-backend-module |
| leo-extract-components | leo-product-eng-extract-components |
| leo-satellite-app-handoff | leo-satellite-app-linking |
| leo-ci-failure-fixing | leo-ci-failure-fixing |
| leo-preflight-checks | leo-preflight-checks |
| leo-pr-hygiene-gate | leo-pr-hygiene-gate |
| leo-convention-audit | leo-product-eng-reviewer-convention-audit |
| leo-frontend-load-speed | leo-product-eng-reviewer-frontend-load-speed |
| leo-debug-bug-fix-verification | leo-debug-bug-fix-verification |
| leo-test-architecture-rules | leo-test-architecture-rules |
| leo-test-suite-audit | leo-test-suite-audit |
| leo-ship | leo-ship |
| leo-promote | leo-promote |
| leo-git-flow-release | leo-git-flow-release |
| leo-backport | leo-backport |
| leo-retarget-branch | leo-retarget-branch |
| leo-persisted-schema-migration | leo-persisted-schema-migration |
| leo-sst-stage-ops | leo-sst-stage-ops |
| leo-add-rule | leo-domain-dev-ex-add-skills-to-organization |
| leo-find-enforcement-opportunities | leo-domain-dev-ex-find-enforcement-opportunities |
| leo-add-skills-to-organization | leo-domain-dev-ex-add-skills-to-organization |
| leo-session-prompt-audit | leo-domain-dev-ex-session-prompt-audit |
| leo-monorepo-health-check | leo-monorepo-health-check |
| leo-domain-dev-ex-declutter-cleanup | leo-domain-dev-ex-declutter-cleanup |
| leo-analytics-tracking-audit | leo-analytics-tracking-audit |
| leo-hotfix | leo-hotfix |
| leo-use-case-prod-error-triage | leo-use-case-prod-error-triage |
| leo-use-case-nonprod-error-triage | leo-use-case-nonprod-error-triage |
| leo-triage-dependabot | leo-use-case-triage-dependabot |
| leo-use-case-write-support-articles | leo-use-case-write-support-articles |
| leo-orchestrator-playbook-steps | leo-ctpo-manager-playbook |
| leo-orchestrator-sync-personal | leo-ctpo-manager-onboard |
| leo-skill-policy-exec-refactor | leo-dev-ex-skill-policy-exec-refactor |
| leo-soft-skills-repo-concepts | leo-constitution |
| leo-agent-behavior-rules | leo-constitution-agent-behavior-rules |
| leo-engineer-roles | leo-constitution-engineer-roles |
| leo-superpowers-stand-ins | leo-constitution-superpowers-stand-ins |

`leo-command-to-skill-alias` stays in `leo-dev-ex` (not renamed).

## What to touch per skill rename

1. `git mv` the skill directory to its new name.
2. Patch `SKILL.md` frontmatter `name:` field to the new name.
3. Patch `description:` line to reflect the new plugin/role.
4. Update all internal references to the old skill name (`references/`, alias files under `plugins/leo-admin-commands/commands/`, agent files that reference the skill).

## Global files updated

- `.claude-plugin/marketplace.json` — plugin list and descriptions
- `scripts/create_manifests.py` — plugin entries (regenerates `plugins/*/.claude-plugin/plugin.json`)
- `tests/lib.sh` — `SKILL_PLUGINS` array
- `docs/raw_sources/plugin-reorganization-plan.md` — this file (skill → plugin mapping table)
- `docs/raw_sources/skills.md` — skill phase groups and role annotations; every skill name listed
- Agent files — `plugins/leo-ctpo/agents/leo-ctpo.md` (was `leo-orchestrator-plan.md`), new `plugins/leo-agentic-manager-product/agents/{leo-ux-researcher,leo-ui-designer,leo-ui-designer-reviewer,leo-eng,leo-eng-reviewer,leo-head-of-product}.md`
- Shared-command alias files under `plugins/leo-admin-commands/commands/`

## Verification

Run `bash tests/run.sh` — only pre-existing failures allowed (`leo-coder-build` name mismatch, `BIOME` unbound). No new failures.

## Constraint verification

- [x] No symlinks
- [x] No duplication — each skill in exactly one plugin
- [x] Reviewer checks conventions are respected (leo-eng-reviewer: convention audit + frontend load speed; leo-ui-designer-reviewer: leo-ui-designer critique)
- [x] PM and leo-head-of-product impersonate all product roles

---

## Plugin navigation

## Plugin: `leo-domain-product-research`

**6 skill(s):**

- [`leo-create-tracker-issue`](skills/leo-create-tracker-issue/)
- [`leo-email-practices`](skills/leo-email-practices/)
- [`leo-init-product-context`](skills/leo-init-product-context/)
- [`leo-plg`](skills/leo-plg/)
- [`leo-reviewing`](skills/leo-reviewing/)
- [`leo-site-ui-refresh`](skills/leo-site-ui-refresh/)

