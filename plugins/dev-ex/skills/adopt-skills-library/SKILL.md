---
name: adopt-skills-library
description: Use when adopting capabilities from an external skills library into a target repo — inventory the target, fetch the external SKILL.md files, gap-analyze covered vs missing, fold behavioral iron laws into agent behavior rules, register any new skills, regenerate the index and run the test suite
argument-hint: <external library repo URL> <target repo path>
allowed-tools: ''
user-invocable: false
capabilities:
  inputs:
    - name: external_repo
      type: string
      required: true
      description: GitHub repo URL of the external skills library (e.g. https://github.com/owner/repo)
    - name: target_repo
      type: string
      required: true
      description: Path to the target repo being adopted into
  outputs:
    - name: result
      type: string
      description: Structured report of the adoption outcome
  preconditions:
    - skill: add-skills-to-organization
      reason: References add-skills-to-organization for placement and one-rule modes
  effects:
    - asks_user: true
      writes_outside: false
  eval:
    pass_criteria:
      - Skill completes without error
      - Output matches expected format
    timeout: 300
---

# Adopt an external skills library

Classify each capability from an external skills library into either an agent behavior rule (preferred) or a new skill (only when the capability can't be expressed as a rule). Do not copy SKILL.md files verbatim; reword for the target repo's audience and conventions.

## When to use

- A target repo references an external plugin's skills (fallback maps, stand-ins, coverage maps) and you need to verify those skills actually exist as files
- You want to import behavioral practices from an external skill library without proliferating new skills
- You need to decide, for each external capability: rule or skill?

## Guard rails (every run)

- **Rules over skills.** A behavioral iron law (how work is done, not which skill to load) goes into the target repo's agent behavior rules file, not a new skill. Create a new skill only when a capability genuinely needs dispatchable inputs/outputs and preconditions.
- **Defaults are yes.** Behavioral rules, new skills, and commit/push all proceed with `yes` as the default — no per-item confirmation. The user is asked once, globally, at the start of Step 6: "Apply rules, create skills, and commit/push? (yes/no)". A single `yes` authorizes everything; `no` stops before any edit.
- **One home per skill.** Never copy into two plugins; a second consumer references the owner by name or registry alias.
- **Generic first.** Product names and mechanics in SKILL.md are generalized before placement, or flagged repo-specific and kept out of plugins.
- **Ask, never guess.** An unresolved owner, a fold-vs-new-skill tie, or a placement conflict goes through ask-user, recommended option first. This is the only per-item question that survives the global yes-default.
- **Show then apply.** The plan/diff is shown before edits land; the global confirmation is the gate. Never commit or push without the global yes.
- **Attribute third-party knowledge.** Author and license travel with the content in NOTICE.md; leave scripts, hooks and catalogues behind.

## The workflow

### Step 1 — Inventory the target repo's skills

Enumerate every SKILL.md in the target repo (`plugins/*/skills/*/SKILL.md` and `plugins/*/commands/*/SKILL.md`). Record plugin, skill name, frontmatter `description`, and `capabilities` block (inputs/outputs/preconditions/effects/eval). This is the baseline coverage map.

### Step 2 — Trace external references in the target repo

Grep the target repo for the external library's name and each cited skill name across docs, wiki, and plugin references. Collect every cite and its context. Flag any skill named in docs but missing as an actual SKILL.md file — that's a gap, not coverage.

### Step 2b — Discover the external repo on the web (if URL not given)

If `external_repo` is not provided, search the web for the library (e.g. `"<library-name> skills" site:github.com` or the library name + "skills library") to find its GitHub repo URL, then confirm the URL with the user before fetching. Do not guess the owner/repo.

### Step 3 — Fetch original SKILL.md files

List the external library's `skills/` directory to get the canonical skill inventory. Fetch each skill's SKILL.md with `web_extract` on:

```
https://raw.githubusercontent.com/<owner>/<repo>/main/skills/<skill-name>/SKILL.md
```

If fetching from the default branch fails or is blocked (403/429, paywall, WAF, bot wall), retry the same path on the `master` branch, then fall back to `web_search` for the skill name to locate a mirror or the GitHub blob page. If a fetch is still blocked, hand the failing URL to the `blocked-page-recovery` skill (403/429/paywall/WAF/bot-wall recovery) before declaring the skill unavailable.

Read each full body: frontmatter `description` (the trigger), iron laws, gate functions, red flags, rationalization prevention tables, and the procedure.

### Step 4 — Gap analysis (covered vs missing)

Build this table:

| External skill | Target stand-in (skill name or "none") | Covered? | Gap / missing |

For each row, decide: is the target's stand-in actually equivalent (same trigger, same iron law, same gate), or just a loose reference?

### Step 4b — Evaluate usefulness on 96-toolkit before proposing skills

Before proposing any pocock capability as a rule or a new skill, evaluate whether it is genuinely useful to 96-toolkit. Score each gap row:

- **Already covered?** If an existing 96-toolkit skill or rule already provides the same trigger + iron law + gate, skip (no action).
- **Behavioral vs dispatchable?** If it's "how work is done" (iron law, gate function), it belongs as a rule — not a skill. Do not propose a skill for a behavioral law.
- **Product-specific?** If it names a vendor/tool not in 96-toolkit's vocabulary (e.g. dependency-cruiser, shoehorn, Claude Code hooks), keep it out unless generalized to the repo's concept.
- **Needs dispatchable I/O?** Only propose a new skill if the capability genuinely needs its own inputs, outputs, preconditions and eval — something the orchestrator would dispatch as a task.
- **Adds net value?** Reject skills that duplicate a stand-in, restate an existing rule, or are too abstract to dispatch (e.g. shared language, design philosophy).

Record the verdict per gap row before any rule or skill is proposed.

### Step 5 — Decide rules vs skills (yes by default)
For each external capability:

- **Behavioral iron law** (how work is done): add as a bold-imperative rule bullet to the target's agent behavior rules file under a new section (e.g. "External-library-derived rules"). Prefer this path. Proceeds with `yes` by default under the global confirmation.
- **Dispatchable capability** (needs its own inputs, outputs, preconditions, eval): create a new skill under the target's appropriate plugin, following the target's SKILL.md frontmatter convention. Place through `add-skills-to-organization` mode 1. Proceeds with `yes` by default under the global confirmation.
- **Already covered** by an existing skill or rule: no action.

### Step 6 — Add rules to agent behavior (yes by default)
Add each new rule as a bold-imperative bullet under the new section in the target's agent behavior rules file. State the iron law and gate function as policy; reword for the target repo's audience. Rules change agent behavior globally, so they need the same test-suite verification as skills.

**Global confirmation (ask once):** before any edit lands, show the plan/diff and ask "Apply rules, create skills, and commit/push? (yes/no)". A single `yes` authorizes rules, skills, and commit/push; `no` stops before any edit. This is the only user confirmation in the run.

### Step 7 — Register and index
Add each new skill to the target's skills catalog (for 96-toolkit: `docs/raw_sources/skills.md`, in the skill → plugin → layer mapping table). Regenerate the index (`scripts/build-index.py`) and confirm `--check` passes.

### Step 8 — Commit and push (yes by default)
On a single `yes` to the global confirmation, commit the rule/skill/catalog changes and push to the branch. Commit by explicit paths, message describing the adoption. Never push to a shared branch without the global yes.

### Step 9 — Verify
Run the target repo's test suite. Confirm no new FAIL lines. A pre-existing failure unrelated to these changes is acceptable; any failure the new skills or rules introduce must be fixed.

## Report format

1. Status line: DONE / PARTIAL / BLOCKED
2. External library scanned; skills fetched (count)
3. Gap analysis table
4. Rules added to agent behavior (file + section + rule list)
5. Skills created (paths) — none if rules-only
6. Catalog and index updated
7. Test results (pass/fail, pre-existing failures noted)
8. Asks user (if any) — one global confirmation only: "Apply rules, create skills, and commit/push? (yes/no)". A `yes` authorizes all edits, the commit, and the push; `no` stops before anything lands. Fold-vs-new-skill ties and unresolved owners are the only per-item questions, decided with the recommended option first.
