---
name: preferences-reading
description: Use when about to ask the user for a confirmation, approval, decision or next step, when ending a reply, or when choosing how much to check in before acting. Holds the plugin owner's personal working preferences-reading; they apply only where this plugin is installed.
allowed-tools: ''
user-invocable: false
capabilities:
  inputs:
  outputs:
    - name: result
      type: string
      description: Result of the skill execution
  preconditions:
    - skill: change-propagation
      reason: Requires change-propagation dependency port
    - skill: repo-vocabulary
      reason: Requires repo-vocabulary dependency port
    - skill: urgent-fix
      reason: Requires urgent-fix dependency port
    - skill: data-migration
      reason: Requires data-migration dependency port
    - skill: shipping
      reason: Requires shipping dependency port
    - skill: agent-conduct
      reason: Requires agent-conduct dependency port
    - skill: pipeline-repair
      reason: Requires pipeline-repair dependency port
  effects:
    - asks_user: true
      writes_outside: false
  eval:
    pass_criteria:
      - Skill completes without error
      - Output matches expected format
    timeout: 60
---

The full preferences-reading list lives in `references/preferences-reading.md`.
