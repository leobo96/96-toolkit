---
name: ui-done-rules
description: Use when a user-visible change is about to be called done or go into a PR - pages, drawers, components, emails and transactional texts.
user-invocable: false
capabilities:
  inputs:
    - name: diff
      type: string
      required: false
      description: PR number or branch; the working diff when absent
  outputs:
    - name: report
      type: string
      description: Done or not done, findings, captures and what was not verified
  preconditions:
    - skill: browser-port
      reason: Falls back to the browser dependency when playwright-cli is absent
    - skill: interface-copy
      reason: Judgement of new strings
    - skill: journey-walking
      reason: Journey and email changes are walked
    - skill: visual-review
      reason: Craft judgement of the captures
  effects:
    - asks_user: true
      writes_outside: false
  eval:
    pass_criteria:
      - Every step is reported as done, skipped with a reason, or not verifiable
      - The verdict is backed by captures that were opened and looked at
    timeout: 900
---

# UI done

Green tests are not a finished UI: done means the change was rendered, looked at and tried where it breaks.

Run by the session that has the browser, after code review. This skill orders the checks; the rules live in the skills it names.

## When to use

A diff a person can see. Not for code-only changes.

## The process

Capture with `playwright-cli`, or the `browser` dependency when it is not installed. Commands: `references/capture.md`.

1. **Scope.** List the changed surfaces, their states and who sees them.
2. **Look.** Each surface at 1440 and 390 px (touch on), before and after, next to its sibling pages. Label every capture `local`, `story` or `stage`. At 390, a `scrollWidth` above 390 is a finding. Open every capture and look at it. On a live page (`local` or `stage`) the console has no new error and no request of the surface fails.
3. **Family.** Search for every other use of the changed component or pattern. Fix a shared cause in the shared component; list the uses left out and why.
4. **Edge data.** Render each data surface with zero, one and 50+ items; huge, tiny, zero and negative amounts; a 60-character word; empty optional fields; 29 Feb, 31 Dec and a far-future date. Clipped text, «NaN», «undefined», «Invalid Date» or a wrong plural blocks done.
5. **Motion and waiting.** When loading, a transition or an error state changed, capture frames and look at them in order, then once with the read delayed and once failing. A skeleton flash, content that jumps, a figure that changes, a doubled button or a failure that looks empty blocks done.
6. **Judge.** The `visual-review` dependency on the captures (on app UI also `design-critique`), and the `interface-copy` dependency on every new string, once per persona. Compare with the `Design system doc` and the `UI decisions folder`; a visible choice no decision covers goes to the user.
7. **Stranger.** New or redesigned surfaces only. A new subagent gets only the capture paths, never the brief or the diff, and says: what this page is, what it wants from me, what I would tap first, what confuses me, what I trust least. A mismatch with the goal is a finding.
8. **Journeys.** Sign-up, purchase, invite or email changes: `journey-walking`.
9. **Report.** Verdict (`done` or `not done`), findings, capture paths with their source, family, then `Not verified` with the reason for each. Anything a step required and you could not check makes it `not done`; a step that does not apply is listed as skipped. Screenshots in the PR follow `UI PR screenshot policy`. Stop what you started by PID.

After a fix, repeat the steps the fix touches, and rerun its tests and review.

## Repo values

Read from the repo's vocabulary (the `repo-vocabulary` dependency): `Dev servers`, `Storybook directory`, `Storybook start command`, `Design system doc`, `UI decisions folder`, `UI PR screenshot policy`. An unset key is named in the report. Capture from a local server or a story, as the repo prefers; never type a password to get a capture: ask.

## Rationalization prevention

| Excuse | Reality |
|---|---|
| "Tests and typecheck pass" | Neither one sees the page. |
| "It is a small change" | Steps 4 and 5 are skipped only when data, loading and errors are untouched, step 7 only when no surface is new or redesigned. Step 2 always runs. |
| "The story looks right" | A story has no siblings and often average data. Say what it cannot show. |
| "I reloaded and it looked fine" | A one-frame flash is invisible by eye. Look at the frames. |
| "I could not check it, but it should work" | That is `Not verified`, and the verdict is not `done`. |

## Red flags

Stop and go back when you are about to say done with a capture you did not open, with average data only, or with your own reading standing in for the stranger's.
