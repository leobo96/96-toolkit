---
name: create-tracker-issue
description: Use when authoring a tracker issue in two parts (engineer view, then agent context); tracker, key and language come from the parent issue or the repo's vocabulary, with the tracker's tools reached through the `tracker` dependency.
disable-model-invocation: true
---

Read `../../workflows/use-case-create-tracker-issue.yml` (relative to this command's folder) and run its steps in `depends_on` order, with the argument given to this command as input. The rules for those steps are in `../../skills/issue-tracker-creating/SKILL.md`: read that file and follow it. If the workflow and those rules disagree, the rules win.
