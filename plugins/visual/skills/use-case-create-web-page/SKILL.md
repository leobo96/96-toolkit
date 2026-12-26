---
name: use-case-create-web-page
description: Use when building a new landing, marketing, pricing, docs, blog or portfolio page from a brief, including one with immersive scroll. Not for changing a page that exists, app screens or decks. Runs the use-case-create-web-page workflow.
user-invocable: false
argument-hint: <the page to build, its audience and action>
capabilities:
  inputs:
    - name: argument
      type: string
      required: false
      description: The brief for the page
  outputs:
    - name: report
      type: string
      description: What was built, what was verified and what was not
  preconditions:
    - skill: web-page-building
      reason: Holds the rules for every step
  effects:
    - asks_user: true
      writes_outside: false
  eval:
    pass_criteria:
      - Skill completes without error
      - Output matches expected format
    timeout: 60
---

Asked to do this task itself (not loaded only for its rules): run `../../workflows/use-case-create-web-page.yml` (from this skill's folder) in `depends_on` order.

# Create web page

The rules live in the `web-page-building` skill: load it, pass it the argument this skill was given, and follow it; this job is its "New page" section, plus what comes before the two job sections. The rules skill wins when a workflow step disagrees with it. This skill only runs the job.
