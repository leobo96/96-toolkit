---
name: whats-next
description: Use when asked what is next, where things stand, or for a progress bar ("pb"), reporting open PRs, runs, worktrees and open items and ranking at most five next actions, or printing a 20-cell progress bar with percent and one next action. Report-only.
disable-model-invocation: true
---

Load the skill `session:next-optimizing`, passing it the argument given to this command: $ARGUMENTS

Then run the `use-case-whats-next` workflow of the `session` plugin, as that skill says. It sits at `../../workflows/use-case-whats-next.yml` from the skill's base directory.

If that skill is not available, say that the `session` plugin must be installed (`claude plugin install session@96-toolkit`) and stop.
