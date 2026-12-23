---
name: curate-wiki
description: Use when asked to curate or refresh a repo's LLM wiki from its raw sources. Runs the use-case-curate-wiki workflow.
disable-model-invocation: true
---

Read `../../workflows/use-case-curate-wiki.yml` (relative to this command's folder) and run its steps in `depends_on` order, with the argument given to this command as input. The rules for those steps are in `../../skills/curate-wiki/SKILL.md`: read that file and follow it. If the workflow and those rules disagree, the rules win.
