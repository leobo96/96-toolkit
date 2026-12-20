---
name: use-case-promote
description: Open/update promotion draft PRs between long-lived branches (changelog by tracker issue), verify release deploys.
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

# Promote

Opens or updates a promotion draft PR between long-lived branches:
1. Open draft PR from source to target branch
2. Generate changelog from tracker issues
3. Never mark ready or merge (user does)
4. Verify release deploy after merge

See `git-flow-release` for detailed operations and `references/branches-and-merges.md` for long-lived branch merge rules.