---
name: leo-use-case-product-flow-coordination
description: Use when coordinating the product flow across roles: specs, reviews, canvas, prototype, code and review steps; each step is brief in, report + artifact out. The manager owns the flow and never does the step's work itself.
user-invocable: false
capabilities:
  inputs:
    - name: brief
      type: string
      required: true
      description: The user's brief or request
  outputs:
    - name: report
      type: string
      description: Structured report with outcome, findings, and recommendations
  preconditions:
  effects:
    - asks_user: false
      writes_outside: false
  eval:
    pass_criteria:
      - Skill produces expected output format
      - All preconditions are met before execution
    timeout: 120
---


# Product flow coordination (leo-use-case-product-flow-coordination)

The manager coordinates the product flow. Each step is a separate role with its own agent file, skill preload, brief contract, and report+artifact output. The manager resolves intent → role through the registry, writes the brief for each step, routes to the role, collects the report and artifact, and passes the artifact forward as input to the next step.

## Flow

The ten steps, in order:

| Step | Role | Input (brief) | Output (report + artifact) |
|------|------|---------------|---------------------------|
| 1. Specs | leo-ux-researcher | idea / bugfix request | decided PRD page |
| 2. Specs review | leo-pm-reviewer | PRD page | scored PRD audit report |
| 3. Visual-design completeness check | leo-ui-designer-reviewer | PRD + spec completeness bar | completeness verdict |
| 4. Design canvas | leo-ui-designer | PRD + completeness verdict | canvas spec |
| 5. Design canvas review | leo-ui-designer-reviewer | canvas spec | canvas audit report |
| 6. Design prototype | leo-prototype-builder | canvas spec | interactive artifact + mechanics ledger |
| 7. Design prototype review | leo-prototype-reviewer | artifact + ledger | usability scores + findings |
| 8. Code | leo-eng | canvas spec + review verdicts | implemented code |
| 9. Code review | leo-eng-reviewer | diff | convention audit + load-speed findings |
| 10. Ship gate | QA → platform | code review verdict | release decision |

Bugfixes enter at step 1 (specs) just like new features: the manager sizes the bugfix, writes the brief, and routes it through the same flow. A trivial bugfix may collapse steps 4–7 (no prototype needed), but the manager decides that, not the role.

## Brief contract

Every step receives a brief block before it opens:

- **Intent:** the capability alias and lane for this step.
- **Goal:** what done looks like at this step, one or two sentences.
- **Inputs:** the previous step's artifact, by reference (path or link), never pasted wholesale.
- **Constraints:** what must not change at this step.
- **Acceptance:** what "done" means here — the artifact shape and the bar the next step needs.
- **Outside data:** what the manager read through the ports; the role does not call ports itself.
- **Transport and tier:** impersonated by default, spawned with stated motivation and model; the tier (S, M or L).

Missing goal or missing input artifact where the step needs one: return `blocked` naming the missing field instead of inventing scope.

## Report contract

Every step returns a report block at close:

- **Outcome:** done, partial or blocked.
- **Artifact:** what this step produced, by reference (the input to the next step).
- **Changed:** files produced or requested.
- **Checks:** checks run at this step, with results.
- **Unverified:** assumptions not grounded, or `none`.
- **Outside requests:** `port | operation | target | content | reason`, or `none`.
- **Open needs:** what the next step or the manager must supply, or `none`.

## Manager responsibilities

- **Size and route:** decides tier S/M/L for the whole request and for each step.
- **Write briefs:** each step's brief is written by the manager before the role opens.
- **Collect reports:** each step's report is collected by the manager before the next step starts.
- **Zero peer-to-peer:** roles never call each other; every handoff goes through the manager.
- **Never does the work:** the manager coordinates; the roles produce specs, canvases, prototypes, code and audits.

## Independence

Review steps (specs-review, design-canvas-review, design-prototype-review, coder-review) are the independence case: spawned or fresh session, never impersonated by the session that produced the work they judge. The manager dispatches them with motivation stated.
