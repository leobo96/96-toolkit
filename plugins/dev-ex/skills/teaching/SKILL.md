---
name: teaching
description: Use when teaching the user a new skill or concept within this workspace over multiple sessions.
user-invocable: false
capabilities:
  inputs:
    - name: topic
      type: string
      required: true
      description: The topic or skill the user wants to learn about.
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

# Teach

Teach the user a new skill or concept, within this workspace, over multiple sessions. This is stateful - the user intends to learn the topic across several sessions.

## Teaching workspace

Treat the current directory as a teaching workspace. The state of learning is captured here:

- `MISSION.md`: the reason the user is interested in the topic; grounds all teaching.
- `./lessons/`: self-contained HTML lessons, one tightly-scoped thing each, titled `0001-<dash-case-name>.html`.
- `./reference/*.html`: compressed learnings - cheat sheets, syntax, glossaries, raw units of knowledge.
- `RESOURCES.md`: resources to ground teaching in contextual knowledge.
- `./learning-records/*.md`: lessons learned, titled `0001-<dash-case-name>.md`.
- `./assets/*`: reusable components shared across lessons.
- `NOTES.md`: scratchpad for user preferences-reading and working notes.

## Philosophy

The user needs knowledge, skills, and wisdom. Design lessons that build long-term retention (storage strength) through retrieval practice, spacing, and interleaving. Each lesson is one self-contained HTML file tied to the mission, completable quickly, with a single tangible win, in the user's zone of proximal development. Only cite URLs opened this session.

## Loop

1. Read the mission and any existing learning records.
2. Establish prerequisites - what the user knows walking in; everything else must be grounded before a later block leans on it.
3. Draft candidate openings; force a pick or hybrid.
4. Grow block by block, pulling material from the pile; each block grounds new concepts.
5. Append to the lesson file as each block is agreed; re-read from disk before every write.

Each lesson recommends a primary source, links to other lessons and reference documents, and reminds the user to ask follow-up questions.
