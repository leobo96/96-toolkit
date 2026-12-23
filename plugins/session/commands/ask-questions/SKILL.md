---
name: ask-questions
description: Use when a pending decision or next step must be put to the user as a question instead of prose, before any write.
argument-hint: "[topic or decision to ask about, or empty = the pending next step]"
disable-model-invocation: true
---

Read `../../workflows/use-case-ask-questions.yml` (relative to this command's folder) and run its steps in `depends_on` order, with the argument given to this command as input. The rules for those steps are in `../../skills/asking-questions/SKILL.md`: read that file and follow it. If the workflow and those rules disagree, the rules win.
