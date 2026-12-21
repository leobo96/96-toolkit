# Organigram — target state

## Organigram — target state

> **Superseded (historical):** written before the 13-plugin layout (`registry`, `shared`, `ctpo` and others). Plugin names below may be old; see ARCHITECTURE.md and `plugins/registry/skills/registry/references/modules.md` for the current state.

# Organigram — Target State (Tiered Org with Team-Lead Routing)

## Tier Model

### Tier 2 — Tech Lead
- `ctpo` — Routes org-wide roles, impersonates each. Directs all Tier 3 pillars.

### Tier 3 — Siblings under Tech Lead
- `head-of-product` — Product team orchestrator (sub-tier 1 inside product team)
- `product-qa` — Independent verification, sign-off gate
- `security` — Independent security verification and sign-off gate (peer of QA, outside product). Runs after QA sign-off for a security-relevant change.
- `product-platform` — Ship, promote, CI/CD, git flow, back-port, SST ops
- `product-operate` — Triage, Dependabot, Sentry, live product ops

### Layer 1 — Base (no deps)
- `core-plugin` — Core + FCIS
- `librarian` — Docs governance and wiki curation. Linked only to the core plugin (constitution): nothing else feeds it and no role depends on it.
- `guard` — Session and tool hooks, workflow guards, Biome lint plugins; loads the constitution core. Linked only to the core plugin: no role depends on it.

### User-Only Commands
- `commands` — User-invoked entry points

## Inside Product Team (sub-hierarchy under head-of-product)

### Sub-tier 1: head-of-product
- `head-of-product` — Sole communication hub for product team. Directs all sub-tier 2 members. Receives reports from all sub-tier 2 members.

### Sub-tier 2 — Sibling sub-teams (all report to head-of-product only)

**PM sub-team:**
- `product-pm` — PM orchestrates product team. Reports to head-of-product.
- `product-pm-reviewer` — Sidecar PRD quality review. Shares no skills with PM. Reports to head-of-product.

**Design sub-team:**
- `product-ui-designer` — Canvas, UI motion, UX. Shares ui-designer skills with ui-designer-reviewer. Reports to head-of-product.
- `product-ui-designer-reviewer` — Design critique review. Shares ui-designer skills with designer. Reports to head-of-product.

**Eng sub-team:**
- `product-eng` — Writes code, fixes own CI failures. Shares eng skills with eng-reviewer. Reports to head-of-product.
- `product-eng-reviewer` — Sidecar: checks conventions, shares eng skills. Reports to head-of-product.

## Edges

### Tech-lead directs (Tier 2 → Tier 3)
| From | To | Label |
|------|-----|-------|
| ctpo | head-of-product | directs |
| ctpo | product-qa | directs |
| ctpo | product-platform | directs |
| ctpo | product-operate | directs |
| ctpo | security | directs |

### Sub-tier 2 → Sub-tier 1 (reports when done)
| From | To | Label |
|------|-----|-------|
| product-pm | head-of-product | reports when done |
| product-pm-reviewer | head-of-product | reports when done |
| product-ui-designer | head-of-product | reports when done |
| product-ui-designer-reviewer | head-of-product | reports when done |
| product-eng | head-of-product | reports when done |
| product-eng-reviewer | head-of-product | reports when done |

### Sub-tier 1 → Sub-tier 2 (directs)
| From | To | Label |
|------|-----|-------|
| head-of-product | product-pm | directs |
| head-of-product | product-pm-reviewer | directs |
| head-of-product | product-ui-designer | directs |
| head-of-product | product-ui-designer-reviewer | directs |
| head-of-product | product-eng | directs |
| head-of-product | product-eng-reviewer | directs |

### Base layer
| From | To | Label |
|------|-----|-------|
| core-plugin | ctpo | feeds |
| core-plugin | commands | feeds |
| core-plugin | librarian | feeds |
| core-plugin | guard | feeds |

**Rule: Zero direct peer-to-peer edges among sub-tier 2 members.** ux-researcher does not talk to ui-designer, eng does not talk to ui-designer-reviewer, etc. All internal product team communication goes through head-of-product.

## Dependency Mismatches (to break / fix)

### M1 — Missing head-of-product → product-pm-reviewer (directs)
PM reviewer must be directed by the head-of-product like every other sub-tier 2 member. Add edge `head-of-product → product-pm-reviewer` labeled "directs".

### M2 — Missing product-pm-reviewer → head-of-product (reports when done)
PM reviewer reports to head-of-product, not to PM. Add edge `product-pm-reviewer → head-of-product` labeled "reports when done".

### M3 — ctpo mislabeled as Layer 3
ctpo is Tier 2, not Layer 3. Change all labels from "Layer 3 — Tech Lead" to "Tier 2 — Tech Lead".

### M4 — Direct peer-to-peer edges among sub-tier 2
Zero `product-* → product-*` edges allowed. Every sub-tier 2 member reports to head-of-product only. Break any direct edges (e.g. ui-designer→ui-designer-reviewer, eng→eng-reviewer).

### M5 — pm-reviewer skill missing
Create `product-ux-research-reviewing` skill with lane `agentic-manager-product-pm-reviewer-prd-review`. PM reviewer shares no skills with PM; output is audit reports consumed by PM.

### M6 — use-case-flowchart.html not updated
Workflow edges must route through head-of-product as the communication hub.

### M7 — ARCHITECTURE.md not updated
Still reflects old Layer 2/3/4 structure. Update to the tiered model with head-of-product as sole Layer 3 hub.

## Verification Checklist

- [ ] Zero direct peer-to-peer edges among sub-tier 2 members
- [ ] ctpo is Tier 2 (zero "Layer 3 — Tech Lead" references)
- [ ] head-of-product is sub-tier 1
- [ ] All 6 sub-tier 2 members are labeled sub-tier 2
- [ ] product-pm-reviewer node added with edges (reports when done + directs)
- [ ] Three sub-regions added for PM, Design, Eng sub-teams
- [ ] use-case-flowchart.html updated with head-of-product routing-doing
- [ ] ARCHITECTURE.md updated
- [ ] `bash tests/run.sh` passes with no new failures vs clean-main baseline


---
