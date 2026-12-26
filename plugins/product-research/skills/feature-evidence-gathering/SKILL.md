---
name: feature-evidence-gathering
description: Use when what users asked about a feature, how strong the evidence is and what the feature does today must be collected, before a product discovery report or a redesign brief.
user-invocable: false
capabilities:
  inputs:
    - name: request
      type: string
      required: true
      description: The feature, request or discussion to gather evidence about
    - name: sources
      type: string
      required: false
      description: Links to maps, drafts, questionnaires, issues or data already collected
  outputs:
    - name: ledger
      type: string
      description: Classified requests, graded evidence, unread sources and, for an existing feature, the limits table
  preconditions:
    - skill: tracker
      reason: Requires tracker dependency port
  effects:
    - asks_user: true
      writes_outside: false
  eval:
    pass_criteria:
      - Every ask is classified and kept
      - Every claim has a source and a grade, and each source is read, sampled or not read
      - Every related tracker issue is read, none sampled, and each reaches the ledger or is set aside with its reason
    timeout: 1800
---

# feature-evidence-gathering: what was asked, how sure we are, what exists

Collect before judging. This skill recommends nothing and designs nothing.

## 1. Triage

Classify every ask, and keep every one:

| Kind | Test | Goes to |
|---|---|---|
| Bug | The product says the user can do it and they cannot, whatever the cause | Bug flow; listed, not discovered |
| Request | The user wants something the product does not allow | The caller |
| In between | It is possible but hidden or contorted | The caller, as a findability problem |

Say two things: **existing feature or new one**, and **isolated ask or the
Nth on an area left alone for a while** (it sets the depth).

Restate each request as a job: *when <situation>, I want <motivation>, so I
can <outcome>*. Keep the asked solution apart from the problem: "let me
withdraw" is not "fund a near goal without leaving the market". Two asks in
one message are two rows.

## 2. Evidence

Read `references/source-exploration.md`. Sweep what exists before asking anyone: team chat, support inbox, the whole
tracker history (every team, closed and canceled included, through the
`tracker` dependency), analytics, existing maps, drafts and earlier
questionnaires with their answers and comments. An existing redesign draft
is read for the requests it carries, and checked for whether it still
matches the product; its design is not judged.

Search the tracker with whole words and synonyms, in every language the
team writes: a stem or one term misses issues, and titles often do not say
the feature.

**The tracker is never sampled.** Read every related issue before the ledger:
follow `references/source-exploration.md`, "Tracker issues".

| Grade | Means |
|---|---|
| E0 | Internal opinion |
| E1 | Reported second-hand (sales or support says customers ask) |
| E2 | Heard from customers directly (interview, ticket, survey) |
| E3 | Observed behaviour (usage data, prototype test) |

- No number without a source. Missing data is a finding ("usage: not
  measured"), never an estimate.
- An answer given to an undefined question or a placeholder is not evidence.

## 3. Audit (existing feature only)

Read `references/audit.md`. Map what the feature does today from its tests
and code, then match each request to the limit it hits and its side
effects. A risk you find that nobody asked about stays in the ledger.

## Output: the ledger

1. **Requests:** one row each with the words as asked, source, the role or segment of who asked,
   kind, job and grade.
2. **Sources:** each read, sampled or not read, with the total matches and why.
3. **Limits:** the table of `references/audit.md`, for an existing feature.
