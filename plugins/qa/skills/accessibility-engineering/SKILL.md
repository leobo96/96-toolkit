---
name: accessibility-engineering
description: Use when auditing an interface for WCAG 2.2 AA conformance and remediating the violations found.
user-invocable: false
capabilities:
  inputs:
  outputs:
    - name: report
      type: string
      description: Structured accessibility audit report
  preconditions:
  effects:
    - asks_user: false
      writes_outside: false
  eval:
    pass_criteria:
      - Skill completes without error
      - Output matches expected format
    timeout: 60
---

# Accessibility engineering

Audits existing interfaces for WCAG 2.2 AA conformance and remediates verified violations. Accessibility is not a polish step — it is an engineering quality standard and a prerequisite for shipping.

## When to use

- Before shipping a user-facing change that needs an accessibility audit
- When a11y issues are reported (screen reader can't read content, keyboard navigation broken)
- When auditing an existing interface for compliance
- When triaging automated a11y findings
- When remediating verified accessibility violations

## Process

Run automated checks first (axe-core or equivalent), then verify manually with keyboard and screen reader. Automated checks are a smoke test, not proof of conformance. Manual keyboard and screen-reader verification is mandatory before shipping.

## Red flags

- Elements that look clickable but are not keyboard-focusable
- Color as the sole indicator of state
- Focus outline removed without a visible replacement
- Missing labels on form inputs
- Empty or unlabeled buttons and links
- Modals that do not trap or restore focus
- No alt text on meaningful images

## Verification

After auditing, confirm: automated audit passes with no critical or serious violations; all interactive elements are keyboard accessible; screen reader navigation by heading, landmark, and link is verified; focus order matches visual order; color contrast passes WCAG thresholds; all form inputs have labels; all images have appropriate alt text.
