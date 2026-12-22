---
name: auditing-current-ux
description: Use when the screens of an existing feature must be audited for where users struggle - a friction inventory before a redesign, or a "why is this hard to use?" question. Not for scoring a proposed design or a prototype.
user-invocable: false
capabilities:
  inputs:
    - name: feature
      type: string
      required: true
      description: The existing feature to audit
    - name: evidence
      type: string
      required: false
      description: Requests, support messages and usage data already collected
  outputs:
    - name: inventory
      type: string
      description: Screens and states with their captures, and the friction inventory
  preconditions:
    - skill: browser
      reason: Captures the screens
  effects:
    - asks_user: true
      writes_outside: false
  eval:
    pass_criteria:
      - Every screen and state is captured or listed as not captured with the reason
      - Every friction has a screen, a source and a severity
      - No finding proposes a layout or a solution
    timeout: 3600
---

# auditing-current-ux: where users struggle today

The unit is the feature as it is now. Report what goes wrong and where;
**never draw or suggest the fix** - that is the designer's work.

## Steps

1. **Inventory screens and states.** Read `references/screen-inventory.md`,
   then capture them through the `browser` dependency.
2. **Walk the task** for each job users bring: what they must know, decide
   and do at each step.
3. **Mine the evidence** already collected: place each complaint or request
   on the screen and step where the person was.
4. **Inspect** each screen against the heuristics, and grade every friction
   per `references/friction-severity.md`.
5. **Note what works** and must survive a redesign.

## Output

Three parts:

1. **State table:** screen or state, width, capture file, where the capture
   comes from, or "not captured" with the reason.
2. **What works:** the behaviour a redesign must keep, with its capture.
3. **Friction inventory:**

| # | Friction | Screen or state | Heuristic | Source | Evidence | Severity |
|---|---|---|---|---|---|---|

- **Source** is `users` (heard from them or observed), `internal` (an
  opinion or a second-hand report from the team) or `expert` (your
  inspection). Only `users` is something users said.
- **Evidence** is the quote, link or capture that shows it.
- A friction is a problem in the user's words: "I cannot tell what will be
  sold", not "add a sell column".
- Not measured is written as "not measured".

## Rationalization prevention

| Excuse | Reality |
|---|---|
| "The fix is obvious, I'll note it" | It narrows the design before it starts. Write the problem. |
| "The code shows the state, no capture needed" | The designer works from what is seen. Capture it or list it as missing. |
| "Nobody complained, so it is fine" | Silence is not evidence. Inspect it and label the finding `expert`. |
