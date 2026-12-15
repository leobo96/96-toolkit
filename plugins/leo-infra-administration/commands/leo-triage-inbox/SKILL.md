---
name: leo-triage-inbox
description: Use when running the `leo-application-prod-ops-triage-inbox` skill by command. Alias for that skill — see it for full rules, steps and output.
argument-hint: "[--since 7d]"
disable-model-invocation: true
---

# leo-triage-inbox (alias)

This command is an alias for the `leo-application-prod-ops-triage-inbox` skill. All rules, steps and output are defined there:

- `plugins/leo-application-prod-ops/skills/leo-application-prod-ops-triage-inbox/SKILL.md` — policy, steps, output
- `plugins/leo-application-prod-ops/skills/leo-application-prod-ops-triage-inbox/references/` — execution mechanics

**Autonomous:** the command runs from trigger to report with no question and no wait for feedback. It collects every source, investigates each item one by one, opens the umbrella and sub-issues in the tracker as the skill prescribes, then reports the work done. Anything that needs a decision (customer reply, prod write, cancellation signal, copy, PR) goes into the "Decisions for you" artifact (one decision box each, recommended option preselected, copyable answers), linked in the report, never asked mid-run. See "Autonomous run" in the skill.

Invoke the `leo-application-prod-ops-triage-inbox` skill directly rather than this alias when possible.
