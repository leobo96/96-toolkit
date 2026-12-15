---
name: leo-email-practices
description: Use when deciding product email strategy before any template is built - which emails to send, the transactional catalog, lifecycle and marketing emails, signup and capture forms, list management and unsubscribes, and legal compliance (CAN-SPAM, GDPR, CASL).
user-invocable: false
capabilities:
  inputs:
  outputs:
    - name: result
      type: string
      description: Result of the skill execution
  preconditions:
    - skill: leo-agentic-manager-product-design-ui-copy-rules
      reason: References leo-agentic-manager-product-design-ui-copy-rules in skill body
    - skill: leo-product-eng-email
      reason: References leo-product-eng-email in skill body
  effects:
    - asks_user: false
      writes_outside: false
  eval:
    pass_criteria:
      - Skill completes without error
      - Output matches expected format
    timeout: 60
---


# Email practices (product)

Product decisions only (what to send, to whom, under which law). The visual and copy pass of a chosen email uses `leo-agentic-manager-product-design-ui-copy-rules`; implementation lives in `leo-product-eng-email`. Read only the reference that matches the decision.

| Decision | Reference |
|---|---|
| Transactional or marketing, consent, unsubscribe, law by region | `references/types-and-compliance.md` |
| Which transactional emails an app needs, and how each is written | `references/transactional-catalog.md` |
| Capture forms, marketing content, suppression, list hygiene, metrics | `references/capture-and-lists.md` |

Not legal advice: a legal question goes to a lawyer, and the strictest applicable rule (usually GDPR) wins when the audience is international.
