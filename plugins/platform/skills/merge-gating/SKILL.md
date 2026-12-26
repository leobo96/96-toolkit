---
name: merge-gating
description: Use when a PR is about to be merged or landed and a verdict is needed first. Decides per PR whether to auto-merge, ask a human to review or stop, with the reason and the person to ask. Report-only until the verdict is AUTO-MERGE.
allowed-tools: ''
user-invocable: false
capabilities:
  inputs:
    - name: pr_number
      type: string
      required: false
      description: PR number or empty to infer from current branch
    - name: sign_off
      type: string
      required: false
      description: QA sign-off verdict with the head it covers
    - name: security_verdict
      type: string
      required: false
      description: Security verdict with the head it covers
  outputs:
    - name: report
      type: string
      description: Structured report with outcome, findings, and recommendations
  preconditions:
    - skill: repo-vocabulary
      reason: Requires repo-vocabulary dependency port
  effects:
    - asks_user: false
      writes_outside: false
  eval:
    pass_criteria:
      - Skill completes without error
      - Output matches expected format
    timeout: 60
---


# Merge gate

**Inside a workflow this skill returns the verdict and nothing else**: it does not load `references/merge-steps.md` and does not merge, delete or back-port. The workflow's merge step does that, behind its own ask.

Output one verdict per PR: `AUTO-MERGE`, `HUMAN-REVIEW` (name the person to ask) or `STOP` (a blocker the developer must fix). Always give the reason on the same line. Roles come from the repo's vocabulary (the `repo-vocabulary` dependency): `Base branch`, `Integration branch`, `Release branch`, `Human-only statuses`, `Domains`, `CI skips drafts`, `CI wait policy`, `UI PR screenshot policy`, `Tracker`.

## Rules
- **No verdict, no merge.** A verdict from an earlier turn expires when other turns intervene or the head SHA changes. Never merge from a background CI notification: consent and verdict belong to the current turn.
- **The release branch is always `HUMAN-REVIEW`.** A PR into `Release branch` is opened as a draft and handed over, never merged or marked ready here. Never squash a long-lived branch into another.
- **AUTO-MERGE needs all of:**
  - the developer's own saved preference allows merging their own PRs into this base (inside a release job, the yes at its merge ask stands for it);
  - the base is `Base branch` or `Integration branch`;
  - a completed, green run of the PR workflow whose `headSha` is the PR head (not just "no red check");
  - state `CLEAN`;
  - no domain owner missing (see Domain owners).
- A sub-PR into an umbrella branch is the exception to the base and green-run conditions: it lands on the local gates (`references/verdict.md`).
- **Domain owners.** Work in an owned area (the `Domains` key) needs that owner. One exception: a saved preference that ignores area ownership for the developer's own work removes that reason alone, never another `HUMAN-REVIEW` hit, a hook, prod data or the release branch. Anything a hook or the repo places with a human stays with a human, including `Human-only statuses`.
- **Evidence comes from the PR body**, or a gate verdict passed to this run, never from memory. A user-visible diff (emails included) needs the review and the UI check done first, with the screenshots the `UI PR screenshot policy` requires. A journey feature needs its walk result in the body.
- **Invoking this skill is not consent to merge despite red checks.** Only an explicit "merge despite red checks" in the current turn overrides, and the report keeps the checks line failed.
- **Report every hit**, not only the first, so the developer sees all blockers at once.

## References
- Before any verdict, read `references/verdict.md`: inputs, ordered STOP and HUMAN-REVIEW checks, the output format.
- After an AUTO-MERGE verdict outside a workflow, or in a workflow's merge step, read `references/merge-steps.md`: rebase, wait, merge, landing proof, hand-off.

## Output
```
VERDICT: HUMAN-REVIEW
Reason: base is the release branch; promotion PRs are never auto-merged
Ask: <person>, because <their domain or role>
Also: checks 12/12 green on abc1234; state CLEAN
```
A `STOP` line names the blocker and the next action: `STOP: checks 11/12 (e2e-ui red) -> fix the failure`. An `AUTO-MERGE` line lists the facts that allowed it. Outside a workflow, continue with `references/merge-steps.md`.

