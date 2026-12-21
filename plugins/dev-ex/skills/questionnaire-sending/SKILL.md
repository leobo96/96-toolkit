---
name: questionnaire-sending
description: Use when turning a decision you can't fully answer into a questionnaire for someone else to fill in.
user-invocable: false
capabilities:
  inputs:
    - name: topic
      type: string
      required: true
      description: The decision or topic the questionnaire is about.
  outputs:
    - name: result
      type: string
      description: Result of the skill execution
  preconditions:
  effects:
    - asks_user: true
      writes_outside: false
  eval:
    pass_criteria:
      - Skill produces expected output format
      - All preconditions are met before execution
    timeout: 120
---

# To questionnaire

Turn a decision you can't fully answer into a questionnaire: a Markdown document the user hands to one person to fill in async, or fills out together over a meeting. The recipient holds knowledge the user lacks; the questionnaire pulls it out of them.

**Grill the send, not the subject.** Interview the user only about the send - who it goes to, and what they need back. The questions target the gap between what the recipient knows and what the user needs.

## Process

1. **Who is it going to?** Ask the recipient's role, expertise, and relationship to the user. This fixes the questionnaire's tone and how much context it must carry.
2. **What do you need back?** Ask the specific decisions or facts the user can't resolve alone.
3. **Write the questionnaire.** Draft questions aimed at the gap, ordered most-important-first, grouped under `##` headings by theme once there are more than a handful.

Write it to `to-questionnaire-<slug>.md` in the current directory (slug from the topic) and report the path. Every item the user named must be covered by a question.

## Document structure

Frame the document as a discovery questionnaire: the user lacks context, the recipient holds it.

# <Questionnaire title>

**Purpose:** why this questionnaire exists and the decision riding on it.
**From:** <the user>, **To:** <the recipient>, **How your answers will be used:** <where they go>

## Context

One paragraph orienting a recipient who wasn't in the user's head.

## How to answer

Deadline and rough effort. Partial answers and "I don't know" are useful; flag anything unsure rather than skipping it.

## <Theme heading>

One `##` section per theme. Each question is one idea, never compound, with an answer stub directly beneath, and a one-line "why this matters" only where the question could be misread.

## Anything else?

A closing catch-all: anything we didn't ask that we should know?
