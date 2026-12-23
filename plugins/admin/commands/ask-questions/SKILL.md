---
name: ask-questions
description: Use when a pending decision or next step must be put to the user as a question instead of prose, before any write.
argument-hint: "[topic or decision to ask about, or empty = the pending next step]"
disable-model-invocation: true
---

Load the skill `session:asking-questions`, passing it the argument given to this command: $ARGUMENTS

Then run the `use-case-ask-questions` workflow of the `session` plugin, as that skill says. It sits at `../../workflows/use-case-ask-questions.yml` from the skill's base directory.

If that skill is not available, say that the `session` plugin must be installed (`claude plugin install session@96-toolkit`) and stop.
