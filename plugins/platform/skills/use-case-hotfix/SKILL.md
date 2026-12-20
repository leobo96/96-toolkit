---
name: use-case-hotfix
description: Apply a hotfix straight to the base branch from the repo's Base branch, draft PR, then back-port.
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
    - skill: preflight-checks
      reason: Repository state verification
  effects:
    - asks_user: false
      writes_outside: false
  eval:
    pass_criteria:
      - Skill completes without error
      - Output matches expected format
    timeout: 60

---

# Hotfix

Applies a hotfix to the base branch:
1. Verify only own commits on base
2. Run root check on base
3. Rebase with `--onto origin/<base>`
4. Force push with `--force-with-lease`
5. Open draft PR to base
6. Back-port to integration branch

See `references/branches-and-merges.md` for the hotfix procedure.