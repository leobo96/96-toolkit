---
name: asking-questions
description: Use when the agent must put a pending decision or next step to the user through the AskUserQuestion tool instead of prose, so the person decides before any write.
user-invocable: false
argument-hint: "[topic or decision to ask about, or empty = the pending next step]"
allowed-tools: ''
capabilities:
  inputs:
    - name: topic
      type: string
      required: false
      description: topic
    - name: decision
      type: string
      required: false
      description: decision to ask about
    - name: empty
      type: string
      required: false
      description: empty = the pending next step
  outputs:
    - name: result
      type: string
      description: Result of the skill execution
  preconditions:
    - skill: preferences-reading
      reason: References preferences-reading in skill body
  effects:
    - writes_file: true
      paths:
        - <skill-specific>
      reason: Skill description indicates writing or creating content
    - asks_user: true
      writes_outside: false
  eval:
    pass_criteria:
      - Skill completes without error
      - Output matches expected format
    timeout: 60
---

Asked to do this task itself (not loaded only for its rules): run `../../workflows/use-case-ask-questions.yml` (from this skill's folder) in `depends_on` order. These rules govern its steps and win on a conflict; a step naming this skill, or an alias of it, means these rules, so do not load it again.

# Ask user question (asking-questions)

Call the `AskUserQuestion` tool now, as your next action, with no prose before it.

1. **What to ask:** the argument if one is given; otherwise the decision or next step currently pending in this session (the open points, the next independent task, a plan to approve).
2. **Shape:** 1-4 questions, 2-4 options each, the recommended option first with "(Recommended)" in its label, a short header, and independent choices as one multi-select. Each question stands on its own: it names the items it is about.
3. **Nothing pending:** ask what the user wants to do next, with the likeliest next tasks as options.
4. **After the answer:** act on it. Do not restate the question or ask for a second confirmation.

"asking-questions" means ask-user: this is the same tool `preferences-reading` preference 4 requires for every next action, triggered on demand.
