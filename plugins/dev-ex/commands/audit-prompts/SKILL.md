---
name: audit-prompts
description: "Use when auditing session logs for prompts the user always answers the same way, or making the orchestrator ask less: finds options accepted every time, manual approvals, one-word replies and hook denials, delivers an HTML report with the findings and proposed edits. Applies nothing."
disable-model-invocation: true
---

Read `../../workflows/use-case-audit-prompts.yml` (relative to this command's folder) and run its steps in `depends_on` order, with the argument given to this command as input. The rules for those steps are in `../../skills/prompt-auditing/SKILL.md`: read that file and follow it. If the workflow and those rules disagree, the rules win.
