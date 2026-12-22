---
name: use-case-product-discovery
description: Use when a feature request, a batch of customer asks or a "should we redesign this?" discussion needs product discovery before any spec, design or issue - the product owner is interviewed and the result is a presentation report with a recommendation.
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
  outputs:
    - name: report
      type: string
      description: Link to the presentation artifact with the discovery report
  preconditions:
    - skill: tracker
      reason: Requires tracker dependency port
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
      - No question or slide contains a placeholder
      - The report is published as a presentation artifact
    timeout: 3600
---

# use-case-product-discovery: from a request to a decision

Discovery answers one question: **what is worth building, and what must be
true for it to work?** It ends with a presentation report. It never designs
screens and never writes specs, issues or code. An existing redesign draft
is read only for the requests it carries; do not judge it.

Page, interview and report are written in the repo's `Copy language`
(else the language of the request). This skill stays in English.

## Phases

Each phase has a gate. Do not start the next one before the gate holds.

| # | Phase | Output | Gate |
|---|---|---|---|
| 1 | Triage | One row per ask, each a bug, a request or in between | Every ask is classified; existing or new feature is decided |
| 2 | Evidence | Evidence ledger | Each claim has a source and a grade; unread sources are listed |
| 3 | Audit | Feature map, limits, request x limit x side effects | Existing feature only; each limit says how it is known |
| 4 | Frame | Outcome, opportunity solution tree, assumption map | Opportunities are problems, not features |
| 5 | Interview | Interview page, answers from the product owner | Answers exist; you never answer for them |
| 6 | Decide | Options, four risks, priority, recommendation | "Do nothing" was one of the options |
| 7 | Report | Presentation artifact | Lint passed; link handed over |

### 1. Triage

Classify every ask before anything else, and keep every one:

| Kind | Test | Goes to |
|---|---|---|
| Bug | The product says the user can do it and they cannot, whatever the cause | Bug flow; listed in the report, not discovered |
| Request | The user wants something the product does not allow | Discovery |
| In between | It is possible but hidden or contorted | Discovery, as a findability problem |

Then answer two questions. **Existing feature or new one?** An existing
one gets phase 3; a new one skips it. **Isolated ask or the Nth on an area
left alone for a while?** Say which: it sets how deep the discovery goes.

Restate each request as a job: *when <situation>, I want <motivation>, so I
can <outcome>*. Keep the asked solution apart from the problem: "let me
withdraw" is not "fund a near goal without leaving the market". Two asks in
one message are two rows.

### 2. Evidence

Sweep what exists before asking anyone: team chat, support inbox, the whole
tracker history (every team, closed and canceled included, through the
`tracker` dependency), analytics, existing maps, drafts and earlier
questionnaires with their answers and comments.

Search the tracker with whole words and synonyms, in every language the
team writes: a stem or one term misses issues, and titles often do not say
the feature.

| Grade | Means |
|---|---|
| E0 | Internal opinion |
| E1 | Reported second-hand (sales or support says customers ask) |
| E2 | Heard from customers directly (interview, ticket, survey) |
| E3 | Observed behaviour (usage data, prototype test) |

- No number without a source. Missing data is a finding ("usage: not
  measured"), never an estimate.
- An answer given to an undefined question or a placeholder is not evidence.

### 3. Audit

Read `references/audit.md`. Map what the feature does today from its tests
and code, then match each request to the limit it hits and its side
effects. A risk you find that nobody asked about stays in the report.

### 4. Frame

- **Opportunity solution tree** (T. Torres): one outcome, then
  opportunities, then candidate solutions, then assumption tests.
- **Assumption map** (D. J. Bland): each assumption placed by importance
  and evidence. Important with weak evidence is what to test first.

### 5. Interview

Read `references/interview.md`. In short: at most 12 questions, each one
able to change the decision, each showing the evidence that makes it worth
asking. Publish `references/interview-page.html` with the config filled in,
then **stop and wait**. If the product owner prefers the terminal, ask the
same questions with ask-user.

Silence is not consent: an unanswered question appears in the report as an
open assumption.

### 6. Decide

- At least three options, including "do nothing" and a cheaper form of
  the ask.
- Score each on the four risks (M. Cagan): value, usability, feasibility,
  business viability (with legal and tax where money moves).
- Priority: RICE only when reach is measured; otherwise value against
  effort, ordinal, and say why.
- Recommendation, what you will **not** do, the riskiest assumption, the
  cheapest test for it, success metrics with a baseline or "to be
  measured", and the result that would stop the work.

### 7. Report

Read `references/report.md`, then build the deck through the `slide-deck`
dependency. Load the `slide-design` dependency before planning the outline.
Run its lint and independent review before handing over the link.

After the link, ask once whether to hand over to planning
(`use-case-idea-to-prd`, then `use-case-prd-to-tracker-work`). Create no
issue and send no message without that yes.

## Rationalization prevention

| Excuse | Reality |
|---|---|
| "The owner already knows how to build it, skip discovery" | Then the interview is short. Write down the assumption they rely on and test it. |
| "I can fill the answers from the thread" | That is your guess with their name on it. Label it as an assumption. |
| "More questions, more insight" | A 40-minute form stays empty. Cut to the questions that change the decision. |
| "I'll leave the request titles to be filled in later" | Never publish a placeholder: answers to it are noise. |
| "The redesign draft is wrong here, I should say so" | Discovery, not design review. Take its requests, leave its screens. |
| "No user asked for this limit, so it stays out" | If the area is being reworked, a known risk counts. |
| "The code says it, so it is a bug" | Until a test or a run shows it, it is a hypothesis. |
| "A number makes the slide stronger" | An invented number destroys the report. Show the gap. |

## Red flags

- A recommendation whose only support is E0 or E1, stated without saying so.
- A solution in the opportunity row of the tree.
- A report with more text slides than diagram slides.
- Overwriting an earlier questionnaire or its answers: create a new page.
