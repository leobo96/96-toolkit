---
name: use-case-init-product
description: Use when initializing or updating a project's PRODUCT.md context layer - audience and jobs, surfaces and modes, proof ledger, constraints, anti-goals, success signals. Runs the use-case-init-product workflow.
user-invocable: false
argument-hint: <project path>
---

Asked to do this task itself (not loaded only for its rules): run `../../workflows/use-case-init-product.yml` (from this skill's folder) in `depends_on` order.

# Init product

The rules live in the `product-context-initializing` skill: load it, pass it the argument this skill was given, and follow it. The rules skill wins when a workflow step disagrees with it. This skill only runs the job.
