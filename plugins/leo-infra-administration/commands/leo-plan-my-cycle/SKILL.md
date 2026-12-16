---
name: leo-plan-my-cycle
description: Use when running the `leo-use-case-plan-my-cycle` skill by command (plan the current cycle, page in the user's language). Alias for that skill; read its references/lessons-cycle-135.md first. See the skill for full rules, steps and output.
argument-hint: "[--team KEY] [--cycle active|next] [--lang it|en] [--publish]"
disable-model-invocation: true
capabilities:
  inputs:
    - name: --team
      type: string
      required: false
      description: Limit to one team key
    - name: --lang
      type: string
      required: false
      description: Language of the plan page (it or en); default the user's language
  outputs:
    - name: result
      type: string
      description: Result of the skill execution
  preconditions:
    - skill: leo-use-case-plan-my-cycle
      reason: References leo-use-case-plan-my-cycle in skill body
  effects:
    - asks_user: true
      writes_outside: false
  eval:
    pass_criteria:
      - Skill completes without error
      - Output matches expected format
    timeout: 60

---

Alias for `leo-use-case-plan-my-cycle`. Pass `--lang it|en` through to the page language. Read `references/lessons-cycle-135.md` of that skill before the first plan.
