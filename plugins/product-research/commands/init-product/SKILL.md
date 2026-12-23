---
name: init-product
description: Use when initializing or updating a project's PRODUCT.md context layer - audience and jobs, surfaces and modes, proof ledger, constraints, anti-goals, success signals. Runs the use-case-init-product workflow.
argument-hint: <project path>
disable-model-invocation: true
---

Read `../../workflows/use-case-init-product.yml` (relative to this command's folder) and run its steps in `depends_on` order, with the argument given to this command as input. The rules for those steps are in `../../skills/init-product/SKILL.md`: read that file and follow it. If the workflow and those rules disagree, the rules win.
