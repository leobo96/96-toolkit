---
name: resume-e2e-audit
description: Use when asked to resume an e2e spec audit. Runs the use-case-resume-e2e-audit workflow.
disable-model-invocation: true
---

Load the skill `qa:use-case-resume-e2e-audit`, passing it the argument given to this command: $ARGUMENTS

Then run the `use-case-resume-e2e-audit` workflow of the `qa` plugin, as that skill says. It sits at `../../workflows/use-case-resume-e2e-audit.yml` from the skill's base directory.

If that skill is not available, say that the `qa` plugin must be installed (`claude plugin install qa@96-toolkit`) and stop.
