---
name: use-case-backport
description: Merge the base back into the integration branch after a squash, hotfix or release.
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

# Backport

Merges the base branch into the integration branch:
1. Merge base into integration with `--no-ff` (never cherry-pick)
2. Handle any conflicts
3. Push to integration branch

A back-port is required after every base-branch merge or direct push when an Integration branch is set.

See `references/branches-and-merges.md` for the back-port merge rule.