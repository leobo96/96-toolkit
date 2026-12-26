# Quality & security

## Quality & security

> **Superseded (historical):** written before the 13-plugin layout (`registry`, `shared`, `ctpo` and others). Plugin names below may be old; see ARCHITECTURE.md and `plugins/registry/skills/registry/references/modules.md` for the current state.

# Global Role-Mismatch Audit Plan

## Goal
Audit every skill, command, and agent for role mismatches — where a skill's name prefix, content, or references place it in the wrong role plugin. Fix each mismatch by moving/renaming or splitting (as we did with `ui-copy-storybook` → designer + coder skills).

## Role definitions (from plugin-reorganization-plan.md)

| Plugin | Real-world role |
|---|---|
| product | Product team (pm, design, eng, reviewers) |
| qa | Independent QA |
| platform | Platform / DevOps (release manager) |
| dev-ex | DevEx (agent capabilities, codebase health) |
| prod-ops | Product Ops / SRE |
| ctpo | Tech Lead / EM (org-wide orchestrator) |
| soft-skills | Soft skills (outside role hierarchy) |
| constitution | Cross-cutting infrastructure |

## Audit categories

### 1. Name-prefix vs plugin mismatch
Every skill named `[role]-*` should live in the plugin matching `[role]`. Exceptions: soft skills (`manager-*`) and `soft-skills-*` live in `soft-skills`.

### 2. Content-based role mismatch
A skill's description and body should concern its plugin's role. E.g., an i18n/glossary skill belongs with design (copy voice/tone), not eng; Storybook mechanics belong with eng, not design. Shell safety rules are cross-cutting (soft skills), not dev-ex.

### 3. Agent → skill reference mismatch
An agent should primarily reference skills from its own role (plus soft skills). A PM agent referencing platform git-flow skills, or a QA agent referencing eng routing-doing rules, suggests a misplaced skill.

### 4. Command → skill alias mismatch
Alias commands under `plugins/admin-commands/commands/` are thin wrappers for skills. Check each wraps the right skill (e.g., `backport` command wraps `backport` skill).

## Execution steps

### Step A: Automated name-prefix scan
Script: for each skill folder, extract `[role]-*` prefix from folder name and frontmatter `name:`; compare to containing plugin. Report mismatches.

### Step B: Content review (manual)
Read each skill's SKILL.md description and body. Flag skills whose content concerns a different role than their plugin.

### Step C: Cross-reference scan
For each skill, list all `*` skill names it references. Flag references to skills outside its own role (excluding `soft-skills-*` which are universally allowed).

### Step D: Report and fix
Produce a mismatch report with proposed fixes (move, rename, split, or leave-as-is with justification). Apply fixes through the rename dictionary (`scripts/renames.tsv`) + `apply-renames.py`.

## Verification
Run `bash tests/run.sh` — only pre-existing failures allowed. No new failures.


---

## Plugin: `qa`

**9 skill(s):**

- [`ci-failure-fixing`](skills/ci-failure-fixing.md)
- [`verification-bug-fixing`](skills/verification-bug-fixing.md)
- [`use-case-e2e-score-to-max`](skills/use-case-e2e-score-to-max.md)
- [`journey-walking`](skills/journey-walking.md)
- [`sweep-pre-launch`](skills/sweep-pre-launch.md)
- [`qa-agent-soul`](skills/qa-agent-soul.md)
- [`sign-off-giving`](skills/sign-off-giving.md)
- [`test-architecture-rules`](skills/test-architecture-rules.md)
- [`test-suite-auditing`](skills/test-suite-auditing.md)

## Plugin: `security`

**3 skill(s):**

- [`security-agent-soul`](skills/security-agent-soul.md)
- [`security-pre-launch-sweep`](skills/security-pre-launch-sweep.md)
- [`sign-off-securing`](skills/sign-off-securing.md)
