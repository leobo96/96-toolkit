---
name: use-case-curate-wiki
description: Use when asked to curate or refresh a repo's LLM wiki from its raw sources. Runs the use-case-curate-wiki workflow.
user-invocable: false
---

Asked to do this task itself (not loaded only for its rules): run `../../workflows/use-case-curate-wiki.yml` (from this skill's folder) in `depends_on` order.

# Curate wiki

The rules live in the `wiki-curating` skill: load it, pass it the argument this skill was given, and follow it. The rules skill wins when a workflow step disagrees with it. This skill only runs the job.
