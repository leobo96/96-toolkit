---
name: use-case-refresh-web-page
description: Use when refreshing or redesigning an existing public web page or site - landing, marketing, pricing, docs, blog, portfolio. Not for a new page, app screens, or the leobo96 personal site, which has its own refresh rules. Runs the use-case-refresh-web-page workflow.
user-invocable: false
argument-hint: <page source path (a URL alone is diagnosis only), and what should improve>
capabilities:
  inputs:
    - name: argument
      type: string
      required: false
      description: The page and the goal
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

Asked to do this task itself (not loaded only for its rules): run `../../workflows/use-case-refresh-web-page.yml` (from this skill's folder) in `depends_on` order.

# Refresh web page

The rules live in the `web-page-building` skill: load it, pass it the argument this skill was given, and follow it; this job is its "Changing a page that exists" section, plus what comes before the two job sections. The rules skill wins when a workflow step disagrees with it. This skill only runs the job.
