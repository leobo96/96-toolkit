---
name: use-case-ship
description: Ship a feature PR end to end — open the PR, run local gates, squash-merge, clean up branch and worktree, back-port, open the draft promotion PR, document in the tracker.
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
    - skill: merge-gate
      reason: Merge readiness validation
  effects:
    - asks_user: false
      writes_outside: false
  eval:
    pass_criteria:
      - Skill completes without error
      - Output matches expected format
    timeout: 60

---

# Ship

Ships a feature PR end to end:
1. Run preflight checks
2. Wait for merge gate verdict
3. Open PR (if not open), run local gates
4. Squash-merge
5. Clean up branch and worktree
6. Back-port (if Integration branch set)
7. Open draft promotion PR
8. Document in the tracker

See `git-flow-release` for detailed operations and `references/branches-and-merges.md` for branch naming and merge shape rules.