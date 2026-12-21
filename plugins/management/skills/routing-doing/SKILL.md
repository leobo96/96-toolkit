---
name: routing-doing
description: Use when a lead (the orchestrator) sizes a change (tier S, M, L), plans, routes or briefs the roles below it, runs a tier L plan, proposes an e2e run, waits on CI, or checks git, PR and worktree preconditions; holds the long steps the lead agents cite.
allowed-tools: ''
user-invocable: false
capabilities:
  inputs:
    - name: brief
      type: string
      required: true
      description: The user's brief or request
    - name: pr_number
      type: string
      required: false
      description: PR number or empty to infer from current branch
  outputs:
    - name: result
      type: string
      description: Result of the skill execution
  preconditions:
    - skill: registry
      reason: Requires registry dependency port
  effects:
    - asks_user: false
      writes_outside: false
  eval:
    pass_criteria:
      - Skill completes without error
      - Output matches expected format
    timeout: 60
---


# Routing method

The orchestrator keeps its role-specific rules in its own file. The long steps load from here, only when needed. Read the one reference for the step you are on; never run a moved step from memory.

## References

- `references/flow.md`: sizing (tiers S, M, L, bugs, e2e plan), the 5-bullet plan, routing-doing and briefing, the one reviewer pass, the agent budget, repo values and heavy checks.
- `references/review-only.md`: reviewing an existing artifact without a designing workflow.
- `references/tier-l.md`: tier L implementation through the superpowers skill, worktrees, umbrella sub-PRs, model choice.
- `references/checks.md`: when and how to propose an e2e run, CI (advisory), git preconditions.
- `references/outside-requests.md`: outside data in the brief, outside requests in the report, who applies them and who is asked.
- `references/repo-orchestrator.md`: layering a repo's own orchestrator, conflict resolutions and their line format.
- The registry (the `registry` dependency): what each role word in a worker skill means; name those skills in the brief.
