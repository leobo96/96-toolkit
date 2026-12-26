---
name: issue-assigning
description: "Use when a set of issues or use-cases is owned by manager-entry: size each one, decide which role one layer below is responsible, load that role's lane before it acts, and verify each task is completed before reporting."
allowed-tools: ''
user-invocable: false
capabilities:
  inputs:
  outputs:
    - name: report
      type: string
      description: Structured report with outcome, findings, and recommendations
    - name: issue
      type: string
      description: Created or updated issue reference
  preconditions:
    - skill: platform-operator
      reason: Requires platform-operator dependency port
    - skill: role-playing
      reason: Requires role-playing dependency port
    - skill: maintainer
      reason: Requires maintainer dependency port
    - skill: code-reviewer
      reason: Requires code-reviewer dependency port
  effects:
    - asks_user: false
      writes_outside: false
    - disallowedTools: mcp__
  eval:
    pass_criteria:
      - Skill produces expected output format
      - All preconditions are met before execution
    timeout: 120
---


# issue-assigning: assign owned issues to the role below and load its lane

When manager-entry owns a set of issues (use-cases), this skill guarantees three things:

1. **Task is completed.** No issue is reported done unless its files are changed, its checks ran with results, and the outcome was reported — outcome first, then what changed, specs and run results, what is left unverified.
2. **Responsible role is decided.** For every issue, manager-entry names exactly one direct report and writes down why: the product role that owns the step (the `product-manager`, `designer`, `design-reviewer`, `coder` or `code-reviewer` dependency), QA, Security, the `platform-operator` dependency, the `maintainer` dependency or DevEx. Devops/infrastructure and releases go to the `platform-operator` dependency; QA sign-off before ship goes to QA. Roles resolve through the registry.
3. **The lane is loaded.** Impersonating the role loads only its lane skill plus its always-on skills (the `role-playing` dependency); spawning it preloads its `skills:` list. The role works only with what its transport loaded.

Read `references/role-assignment.md` for the step-by-step, the role → skills mapping, and the completion check. Never run a moved step from memory.
