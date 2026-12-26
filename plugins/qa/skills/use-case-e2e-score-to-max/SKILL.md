---
name: use-case-e2e-score-to-max
description: Use when raising a large Playwright e2e corpus to the top score on the five-criteria rubric, or rescoring it and publishing the audit. Covers checking edits before a test run, what worked, and when agents pay off. Runs the use-case-e2e-score-to-max workflow.
user-invocable: false
---

Asked to do this task itself (not loaded only for its rules): run `../../workflows/use-case-e2e-score-to-max.yml` (from this skill's folder) in `depends_on` order.

# E2e score to max

The rules live in the `e2e-score-raising` skill: load it, pass it the argument this skill was given, and follow it. The rules skill wins when a workflow step disagrees with it. This skill only runs the job.
