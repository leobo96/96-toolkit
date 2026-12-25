---
name: use-case-product-discovery
description: Use when a feature request, a batch of customer asks or a "should we redesign this?" discussion needs product discovery before any spec, design or issue - existing sources are explored, users are asked about the gaps and the result is a presentation report with a recommendation.
argument-hint: "<the request, a thread link or a feature name> [sources...]"
user-invocable: false
capabilities:
  inputs:
    - name: request
      type: string
      required: true
      description: The request, discussion link or feature that started the discovery
    - name: sources
      type: string
      required: false
      description: Links to maps, drafts, questionnaires, issues or data already collected
    - name: report
      type: string
      required: false
      description: Provisional report to update, when resuming an earlier discovery
    - name: questionnaire
      type: string
      required: false
      description: Its questionnaire, or the answers pasted as text
  outputs:
    - name: questionnaire
      type: string
      description: Link to the user questionnaire artifact, when there are gaps users can answer
    - name: report
      type: string
      description: Link to the presentation artifact with the discovery report, or the short answer when the discovery stops early
    - name: resume
      type: string
      description: Answer target, closing date and the links needed to resume
  preconditions:
    - skill: feature-evidence
      reason: Source exploration, triage, evidence grades and the audit of what exists
    - skill: artifact-publishing
      reason: Requires artifact-publishing dependency port
    - skill: slide-deck
      reason: Builds the report deck
    - skill: slide-design
      reason: Rules for how the report deck reads
  effects:
    - asks_user: true
      writes_outside: true
  eval:
    pass_criteria:
      - Every claim in the report has a source or is labelled an assumption
      - Each source is marked read, sampled or not read; the tracker is always read in full
      - Every user question names the decision its answer changes
      - Past phase 3, the report is published as a presentation artifact, provisional until final
      - Every skipped phase is named with its reason
    timeout: 3600
---

Asked to do this task itself (not loaded only for its rules): run `../../workflows/use-case-product-discovery.yml` (from this skill's folder) in `depends_on` order. These rules govern its steps and win on a conflict; a step naming this skill means these rules, so do not load it again.

# use-case-product-discovery: from a request to a decision

Discovery answers one question: **what is worth building, and what must be
true for it to work?** The team does the discovery; the product owner takes
the decision and is not a research subject. It never designs screens and
never writes specs, issues or code. Once a redesign is decided and the
designer needs their starting report, that is `use-case-redesign-brief`.

Pages and report are written in the repo's `Copy language` (else the
language of the request). This skill stays in English.

## Phases

Each phase has a gate. Do not start the next one before the gate holds.

| # | Phase | Output | Gate |
|---|---|---|---|
| 1 | Kick-off | Outcome, constraints, decision and deadline | The decision to take is named |
| 2 | Explore | Evidence ledger and, for an existing feature, its limits | Each source read, sampled or not read; the tracker always read in full |
| 3 | Frame | Opportunities, assumptions, gaps and who can answer each | Opportunities are problems, not features |
| 4 | Ask users | Questionnaire page | Page published; each question names the decision it changes |
| 5 | Provisional report | Presentation artifact with the open gaps | Lint passed; independent review done or marked pending |
| 6 | Learn | Answers, calls, the riskiest assumption test or its result | Target or closing date reached, or the person says to go on |
| 7 | Final | Same report re-scored and updated | The product owner's decision, or the open assumptions, recorded |

**Depth follows the stake.** An isolated, cheap ask may stop after phase 3
with a short answer. A repeated or costly one runs all seven. Say which and
why. No gap that users can answer: skip 4 and 6, and still name the cheapest
test of the riskiest assumption.

### 1. Kick-off

At most three questions to whoever asked for the discovery, with ask-user,
skipping what the request already says: which outcome matters, what cannot
change, which decision is needed and by when. Their opinions about what
users want are E0, never findings.

### 2. Explore

Run it through the `feature-evidence` dependency, before asking any user:
never ask what a source can answer.

### 3. Frame

- **Opportunity solution tree** (T. Torres): one outcome, then
  opportunities, then candidate solutions, then assumption tests.
- **Assumption map** (D. J. Bland): each assumption placed by importance
  and evidence. Important with weak evidence is what to test first.
- **Gap list:** each unknown, and who can answer it: users, the team that
  talks to them, usage data, engineering.

### 4. Ask users

Read `references/user-questionnaire.md` and publish
`references/questionnaire-page.html` with the config filled in. By default
it is a page the team reviews and uses; reaching customers directly needs a
channel they can open. **You never send it**: the person shares it.

A survey measures how common a known problem is. When the problem itself is
unclear, propose a few short calls as well.

### 5. Provisional report

Apply the decision method below to what you know, then read
`references/report.md` and build the deck through the `slide-deck`
dependency. Load the `slide-design` dependency before planning the outline.
Do not wait for the answers. **The run ends here:** give both links, the
answer target, the closing date and how to resume.

### 6. Learn

A later run, with `report` and `questionnaire` given, starts here: on the
closing date or when the person asks. Read the answers, propose or run the
cheapest test of the riskiest assumption and name the result that would stop
the work. Silence is not consent: an unanswered question stays an open
assumption.

### 7. Final

Re-score with what was learned and update the same report. It stops being
provisional when no open gap would change the recommendation, or when the
product owner decides anyway, with the open assumptions listed. Then ask
once whether to hand over to the designer's brief
(`use-case-redesign-brief`, when a redesign is recommended) or to planning
(`use-case-run-idea-to-prd`, then `use-case-prd-to-tracker-work`). Create no
issue and send no message without that yes.

## The decision method (phases 5 and 7)

- At least three options, including "do nothing" and a cheaper form of
  the ask.
- Score each on the four risks (M. Cagan): value, usability, feasibility,
  business viability (with legal and tax where money moves).
- Priority: RICE only when reach is measured; otherwise value against
  effort, ordinal, and say why.
- Recommendation, what you will **not** do, the riskiest assumption and its
  cheapest test, success metrics with a baseline or "to be measured", and
  the stop rule.

## Rationalization prevention

| Excuse | Reality |
|---|---|
| "The owner already knows what users want" | That is E0. Write it as an assumption and test it. |
| "I can fill the answers from the thread" | That is your guess with their name on it. Label it as an assumption. |
| "More questions, more insight" | A long form stays empty. Cut to the questions that change the decision. |
| "Ask them if they would use it" | People predict badly. Ask what they did the last time. |
| "The team answered for the customers" | That is second-hand, E1, not E2. |
| "No user asked for this limit, so it stays out" | If the area is being reworked, a known risk counts. |
| "The code says it, so it is a bug" | Until a test or a run shows it, it is a hypothesis. |
| "A number makes the slide stronger" | An invented number destroys the report. Show the gap. |

## Red flags

- A recommendation whose only support is E0 or E1, stated without saying so.
- A solution in the opportunity row of the tree.
- A question to users that a source already answers.
- A report with more text slides than diagram slides.
- Overwriting an earlier questionnaire or its answers: create a new page.
