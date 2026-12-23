---
name: init-design
description: Use when initializing or updating a project's DESIGN.md visual identity layer - tokens and rules extracted from real code and assets. Not for designing or reviewing a page or deck, or inventing a brand.
argument-hint: <project path>
disable-model-invocation: true
---

Read `../../workflows/use-case-init-design.yml` (relative to this command's folder) and run its steps in `depends_on` order, with the argument given to this command as input. The rules for those steps are in `../../skills/init-design/SKILL.md`: read that file and follow it. If the workflow and those rules disagree, the rules win.
