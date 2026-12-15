# Agent state template

## Purpose

Defines what persists across turns for an agent, what is ephemeral (turn-scoped), and how the orchestrator manages state during workflow execution.

## State fields

| Field | Scope | Description |
|---|---|---|
| `agent_name` | Persistent | Name of the agent (matches manifest) |
| `current_brief` | Turn-scoped | The brief currently being executed |
| `current_report` | Turn-scoped | The report produced in the last turn |
| `conversation_history` | Session-scoped | List of prior briefs/reports in this session |
| `outside_requests_pending` | Turn-scoped | Outside requests returned but not yet fulfilled by the orchestrator |
| `artifacts_produced` | Session-scoped | List of artifacts (files, pages, issues, PRs) created by this agent |
| `checks_run` | Session-scoped | List of checks run and their results |
| `open_risks` | Session-scoped | Risks identified but not yet resolved |
| `last_dispatched_at` | Persistent | Timestamp of last dispatch |

## State persistence

- **Persistent state** survives across turns within a session: agent name, conversation history, artifacts produced, checks run, open risks, last dispatched timestamp.
- **Turn-scoped state** is reset after each report: current brief, current report, pending outside requests.
- The orchestrator reads and writes state via the agent's state file: `.hermes/agents/<agent-name>/state.json`

## Example state file

```json
{
  "agent_name": "leo-eng",
  "current_brief": null,
  "current_report": null,
  "conversation_history": [
    {
      "turn": 1,
      "brief": { "agent": "leo-eng", "task": "Implement invite flow", "acceptance_criteria": ["API endpoint", "DB migration", "Tests pass"] },
      "report": { "status": "done", "outcome": "Invite flow implemented", "changed": ["src/invite.ts"], "checks": [] }
    }
  ],
  "outside_requests_pending": [],
  "artifacts_produced": ["src/invite.ts", "test/invite.test.ts"],
  "checks_run": [ { "name": "typecheck", "result": "pass" } ],
  "open_risks": [],
  "last_dispatched_at": "2026-12-15T22:00:00Z"
}
```

## Orchestrator state management

1. Before dispatching an agent, the orchestrator loads the agent's state file (or creates a new one).
2. The agent receives the previous report as part of its brief context (`previous_reports`).
3. After the agent reports, the orchestrator merges the report into state, fulfills any `outside_requests`, and saves state.
4. If an agent returns `status: blocked` or `status: needs_context`, the orchestrator pauses the workflow and waits for resolution.
