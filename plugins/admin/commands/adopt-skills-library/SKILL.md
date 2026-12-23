---
name: adopt-skills-library
description: Use when adopting capabilities from an external skills library into a target repo — inventory the target, fetch the external SKILL.md files, gap-analyze covered vs missing, fold behavioral iron laws into agent behavior rules, register any new skills, regenerate the index and run the test suite
argument-hint: <external library repo URL> <target repo path>
disable-model-invocation: true
---

Load the skill `dev-ex:library-skills-adopting`, passing it the argument given to this command: $ARGUMENTS

Then run the `use-case-adopt-skills-library` workflow of the `dev-ex` plugin, as that skill says. It sits at `../../workflows/use-case-adopt-skills-library.yml` from the skill's base directory.

If that skill is not available, say that the `dev-ex` plugin must be installed (`claude plugin install dev-ex@96-toolkit`) and stop.
