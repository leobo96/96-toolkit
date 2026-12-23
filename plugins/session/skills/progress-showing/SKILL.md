---
name: progress-showing
description: "Use when asked for a progress bar or \"pb\": prints a 20-cell bar with percent, the step list and one next action for where the current work stands. Report-only."
argument-hint: "[percent 0-100, or empty = infer from the task list or plan]"
disallowed-tools: Edit Write NotebookEdit
user-invocable: false
capabilities:
  inputs:
    - name: percent
      type: string
      required: false
      description: percent 0-100
    - name: empty
      type: string
      required: false
      description: empty = infer from the task list
    - name: plan
      type: string
      required: false
      description: plan
  outputs:
    - name: report
      type: string
      description: Structured report with outcome, findings, and recommendations
  preconditions:
  effects:
    - asks_user: true
      writes_outside: false
  eval:
    pass_criteria:
      - Skill completes without error
      - Output matches expected format
    timeout: 60
---


# Progress bar (pb)

Show a progress bar for where the current work stands. Output only the bar block, no preamble. Report-only: change nothing.

## Steps
1. Take the steps from the task list or plan in this conversation. With none, infer 3 to 7 steps from the work so far.
2. Count done, in progress and total.
3. Print exactly this shape (20 cells, `█` done, `░` left, percent = done / total rounded):

```
[████████░░░░░░░░░░░░] 40%  (2/5 steps)
✓ step done
▶ step in progress
○ step not started
```

4. Last line: `Next: <one concrete action>`. This is the one place a next action is a plain line, not an `ask-user`: the bar block is exactly what the person asked for.

If the argument is a number from 0 to 100, draw a bar for that percent and skip the step list.

Nothing pending in the session: print the full bar `[████████████████████] 100%` and `Next: nothing to do`.
