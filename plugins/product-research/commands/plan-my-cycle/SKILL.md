---
name: plan-my-cycle
description: Use when running the `use-case-plan-my-cycle` skill by command (plan the current cycle, page in the user's language). Alias for that skill. See the skill for full rules, steps and output.
argument-hint: "[--team KEY] [--cycle active|next] [--lang it|en] [--week] [--publish]"
disable-model-invocation: true
capabilities:
  inputs:
    - name: --team
      type: string
      required: false
      description: Limit to one team key
    - name: --week
      type: string
      required: false
      description: Plan by day, Monday to Friday, past days as done / should have been done
    - name: --lang
      type: string
      required: false
      description: Language of the plan page (it or en); default the user's language
  outputs:
    - name: result
      type: string
      description: Result of the skill execution
  preconditions:
    - skill: use-case-plan-my-cycle
      reason: References use-case-plan-my-cycle in skill body
  effects:
    - asks_user: true
      writes_outside: false
  eval:
    pass_criteria:
      - Skill completes without error
      - Output matches expected format
    timeout: 60

---

Alias for `use-case-plan-my-cycle`. Pass `--week` for the Monday-to-Friday plan (mechanics section 8). Pass `--lang it|en` through to the page language. The skill reads its own cycle lessons first.
