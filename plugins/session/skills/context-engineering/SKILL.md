---
name: context-engineering
description: Use when curating agent context — rules first, then spec, then relevant source files — and managing the context budget.
user-invocable: false
capabilities:
  inputs:
  outputs:
    - name: result
      type: string
      description: Result of context setup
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

# Context engineering

Feeds agents the right information at the right time. Context is the single biggest lever for agent output quality — too little and the agent hallucinates, too much and it loses focus.

## Context hierarchy

Structure context from most persistent to most transient:

1. Rules files (AGENTS.md, CLAUDE.md) — always loaded, project-wide
2. Spec / architecture docs — loaded per feature or session
3. Relevant source files — loaded per task
4. Error output / test results — loaded per iteration
5. Conversation history — accumulates, compacts

## Context budget management

The context window is a working desk, not a filing cabinet. Compact proactively well before the limit. Cut first: past failed attempts, verbose tool output, conversational back-and-forth, replaced drafts. Protect until the end: the original task definition, the current error or failing test, the file being edited, hard constraints. Compress before dropping — summarize exploration into one sentence capturing the conclusion.

## Anti-patterns

- Context starvation: agent invents APIs or ignores conventions — load rules file and relevant source files first
- Context flooding: agent loses focus under thousands of lines of non-task-specific context — keep under 2,000 focused lines per task
- Stale context: agent references outdated patterns — start fresh sessions when context drifts
- Missing examples: agent invents a new style — include one example of the pattern to follow
- Implicit knowledge: if it is not written down, it does not exist — write rules files
- Silent confusion: agent guesses when it should ask — surface ambiguity explicitly

## Verification

After setting up context, confirm: rules file exists and covers tech stack, commands, conventions, and boundaries; agent output follows the patterns shown; agent references actual project files; context is refreshed when switching tasks; task-critical content is positioned last in context.
