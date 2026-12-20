---
name: use-case-retarget-branch
description: Rebase conflicting PRs and move feature branches to another base.
user-invocable: false
capabilities:
  inputs:
  outputs:
    - name: result
      type: string
      description: Result of the skill execution
  preconditions:
    - skill: git-flow-release
      reason: Core git operations
  effects:
    - asks_user: false
      writes_outside: false
  eval:
    pass_criteria:
      - Skill completes without error
      - Output matches expected format
    timeout: 60

---

# Retarget Branch

Rebases a conflicting PR onto its base and/or moves a feature branch to another base:
1. Check PR base before rebasing
2. Rebase feature branches autonomously
3. Verify no merge-base conflicts
4. Run root check on rebase target
5. Force push with `--force-with-lease`
6. Stop on unclear conflicts

Never rebase on shared branches (base, integration, release) or stacked branches.

See `references/rebase-and-force-push.md` for rebase rules.