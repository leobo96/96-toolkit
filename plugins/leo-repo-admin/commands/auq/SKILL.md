---
name: auq
description: Use when the user types /auq to make the agent put the pending decision or next step to them through the AskUserQuestion tool instead of prose.
argument-hint: "[topic or decision to ask about, or empty = the pending next step]"
disable-model-invocation: true
allowed-tools: ''
---

# Ask user question (auq)

Call the `AskUserQuestion` tool now, as your next action, with no prose before it.

1. **What to ask:** the argument if one is given; otherwise the decision or next step currently pending in this session (the open points, the next independent task, a plan to approve).
2. **Shape:** 1-4 questions, 2-4 options each, the recommended option first with "(Recommended)" in its label, a short header, and independent choices as one multi-select. Each question stands on its own: it names the items it is about.
3. **Nothing pending:** ask what the user wants to do next, with the likeliest next tasks as options.
4. **After the answer:** act on it. Do not restate the question or ask for a second confirmation.

"auq" means ask-user: this is the same tool `leo-repo-admin-preferences` preference 4 requires for every next action, triggered on demand.
