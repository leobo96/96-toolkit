# Agent industry exploration — gaps and decisions

## Context

The repo's agent system was reviewed against public industry patterns (function/tool calling, LangChain/CrewAI/AutoGen tool wrappers, Microsoft Copilot plugins, AWS Bedrock agents, enterprise AI orchestration). The goal: make agents discoverable, composable, and machine-readable so an orchestrator can dispatch them over structured workflows.

## What matches industry practice

| Pattern | Repo status |
|---|---|
| Agent manifest (name, role, tools, model) | YAML frontmatter in `plugins/leo-infra-souls/agents/*.md` |
| System prompt / instructions | Prose body in soul skill `skills/leo-*-agent-soul/SKILL.md` |
| Preloaded capabilities | `skills:` array + soul skill references specific domain skills |
| Output / report contract | `## Report` section (outcome-first: outcome, changed, checks, unverified, open risks) |
| Separation of concerns | Entry shell calls outside systems; roles get data in brief, hand up requests |
| Model routing tiers | `model: inherit` + harness mapping comments for cheap/standard/strong |
| Soul-skill delegation | Agent file = thin manifest; soul skill = full rules (similar to config+prompt split) |

## Gaps vs industry standard

| Industry standard | Repo status | Gap |
|---|---|---|
| Structured agent schema (JSON/YAML schema for agent configs) | Custom free-form YAML | No machine-readable schema; hand-written agent files |
| Explicit handoff protocol | Implicit dispatch/report | No defined transport or schema for agent-to-agent handoffs |
| State / memory management | Not defined | No conversation history, shared scratchpad, or persistent state schema |
| Observability (traces, spans, token usage) | Not defined | No tracing or observability configuration |
| Evaluation guardrails | `eval:` block with generic pass criteria | No output validation, retry policies, human-in-the-loop checkpoints per agent |
| Agent discovery | File-based scan of `agents/` folder | No registry mapping agent names to capabilities |

## Decisions made

1. **Add a JSON schema for agent files** — validates `name`, `description`, `model`, `tools`, `skills` fields so agent manifests are machine-readable.

2. **Add a handoff protocol schema** — structured JSON schema for briefs (input to an agent) and reports (output from an agent), so agents can pass typed data between each other.

3. **Add state management** — define what persists across turns (agent state file), what's ephemeral (turn-scoped brief), and how the orchestrator manages it.

4. **Make the report contract machine-readable** — JSON schema for report output so downstream agents can parse it without reading prose.

5. **Agent registry** — machine-readable index in `plugins/leo-infra-souls/agents/registry.md` mapping agent names to capabilities, preloaded skills, and the soul skill that owns their rules.

## Files created

- `docs/raw_sources/agent-industry-exploration.md` — this document
- `plugins/leo-infra-souls/agents/registry.md` — machine-readable agent index
- `schemas/agent.schema.json` — JSON schema for agent manifest files
- `schemas/handoff.schema.json` — JSON schema for brief/report handoffs
- `plugins/leo-infra-souls/agents/state-template.md` — agent state persistence template

## What was NOT changed

- Agent frontmatter remains free-form YAML (validated by schema, not replaced)
- Prose bodies in domain/application skill `SKILL.md` files are kept (agents need rules)
- Admin command prose stays removed (they're thin aliases)
