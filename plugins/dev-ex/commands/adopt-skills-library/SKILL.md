---
name: adopt-skills-library
description: Use when adopting capabilities from an external skills library into a target repo — inventory the target, fetch the external SKILL.md files, gap-analyze covered vs missing, fold behavioral iron laws into agent behavior rules, register any new skills, regenerate the index and run the test suite
argument-hint: <external library repo URL> <target repo path>
disable-model-invocation: true
---

Read `../../workflows/use-case-adopt-skills-library.yml` (relative to this command's folder) and run its steps in `depends_on` order, with the argument given to this command as input. The rules for those steps are in `../../skills/library-skills-adopting/SKILL.md`: read that file and follow it. If the workflow and those rules disagree, the rules win.
