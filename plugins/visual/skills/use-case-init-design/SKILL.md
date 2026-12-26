---
name: use-case-init-design
description: Use when initializing or updating a project's DESIGN.md visual identity layer - tokens and rules extracted from real code and assets. Not for designing or reviewing a page or deck, or inventing a brand. Runs the use-case-init-design workflow.
user-invocable: false
argument-hint: <project path>
---

Asked to do this task itself (not loaded only for its rules): run `../../workflows/use-case-init-design.yml` (from this skill's folder) in `depends_on` order.

# Init design

The rules live in the `design-system-initializing` skill: load it, pass it the argument this skill was given, and follow it. The rules skill wins when a workflow step disagrees with it. This skill only runs the job.
