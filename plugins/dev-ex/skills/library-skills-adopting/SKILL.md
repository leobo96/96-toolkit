---
name: library-skills-adopting
description: Use when adopting capabilities from an external skills library into a target repo — inventory the target, fetch the external SKILL.md files, gap-analyze covered vs missing, fold behavioral iron laws into agent behavior rules, register any new skills, regenerate the index and run the test suite
user-invocable: false
argument-hint: <external library repo URL> <target repo path>
allowed-tools: ''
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
    - skill: skills-organization-adding
      reason: References skills-organization-adding for placement and one-rule modes
  effects:
    - asks_user: true
      writes_outside: false
  eval:
    pass_criteria:
      - Skill completes without error
      - Output matches expected format
    timeout: 300
---

Asked to do this task itself (not loaded only for its rules): run `../../workflows/use-case-adopt-skills-library.yml` (from this skill's folder) in `depends_on` order. These rules govern its steps and win on a conflict; a step naming this skill, or an alias of it, means these rules, so do not load it again.

# Adopt an external skills library

Classify each capability from an external skills library into either an agent behavior rule (preferred) or a new skill (only when the capability can't be expressed as a rule). Do not copy SKILL.md files verbatim; reword for the target repo's audience and conventions.

## When to use

- A target repo references an external plugin's skills (fallback maps, stand-ins, coverage maps) and you need to verify those skills actually exist as files
- You want to import behavioral practices from an external skill library without proliferating new skills
- You need to decide, for each external capability: rule or skill?

See `references/adopt-skills-library-execution.md` for detailed step mechanics, pitfall notes, guard rails, and the value-judgment criteria expanded.

## Report format

1. Status line: DONE / PARTIAL / BLOCKED
2. External library scanned; skills fetched (count)
3. Gap analysis table
4. Value judgments (Step 4b verdict table: external skill → verdict → one-line reason)
5. Rules added to agent behavior (file + section + rule list)
6. Skills created (paths) — none if rules-only
7. Catalog and index updated
8. Test results (pass/fail, pre-existing failures noted)
9. Asks user (if any) — one global confirmation only: "Apply rules, create skills, and commit/push? (yes/no)". A `yes` authorizes all edits, the commit, and the push; `no` stops before anything lands. Fold-vs-new-skill ties and unresolved owners are the only per-item questions, decided with the recommended option first.
