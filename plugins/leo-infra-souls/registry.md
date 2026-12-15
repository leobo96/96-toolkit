# Agent registry

Machine-readable index of all agents in the repository. Each agent is defined by a manifest file in `plugins/leo-infra-souls/agents/<agent-name>.md` (validated against `schemas/agent.schema.json`) and a soul skill that holds the full rules.

| Agent | Plugin | Soul skill | Reports to | Can spawn | Preloaded skills |
|---|---|---|---|---|---|
| `leo-manager-entry` | leo-infra-souls | leo-manager-entry-agent-soul | (orchestrator) | true | leo-manager-entry-agent-soul |
| `leo-eng` | leo-infra-souls | leo-eng-agent-soul | leo-manager-entry | false | leo-product-eng-coder-spec-driven, leo-product-eng-coding-principles |
| `leo-eng-reviewer` | leo-infra-souls | leo-eng-reviewer-agent-soul | leo-manager-entry | false | leo-product-eng-reviewer-convention-audit |
| `leo-ux-researcher` | leo-infra-souls | leo-ux-researcher-agent-soul | leo-manager-entry | false | leo-use-case-idea-to-prd, leo-use-case-prd-to-tracker-work |
| `leo-pm-reviewer` | leo-infra-souls | leo-pm-reviewer-agent-soul | leo-manager-entry | false | leo-product-eng-reviewer-convention-audit |
| `leo-ui-designer` | leo-infra-souls | leo-ui-designer-agent-soul | leo-manager-entry | false | leo-agentic-manager-product-design-canvas-spec |
| `leo-ui-designer-reviewer` | leo-infra-souls | leo-ui-designer-reviewer-agent-soul | leo-manager-entry | false | leo-agentic-manager-product-design-reviewer-critique-review |
| `leo-qa` | leo-infra-souls | leo-qa-agent-soul | leo-manager-entry | false | leo-sign-off, leo-pre-launch-sweep |
| `leo-security` | leo-infra-souls | leo-security-agent-soul | leo-manager-entry | false | leo-security-pre-launch-sweep, leo-security-sign-off |
| `leo-platform` | leo-infra-souls | leo-platform-agent-soul | leo-manager-entry | false | leo-ship, leo-promote |
| `leo-dev-ex` | leo-infra-souls | leo-dev-ex-agent-soul | leo-manager-entry | false | leo-domain-dev-ex-add-skills-to-organization |
| `leo-dev-ex-reviewer` | leo-infra-souls | leo-dev-ex-reviewer-agent-soul | leo-manager-entry | false | leo-monorepo-health-check |
| `leo-copywriter-builder` | leo-infra-souls | leo-copywriter-builder-agent-soul | leo-manager-entry | false | leo-copy-building |
| `leo-copywriter-reviewer` | leo-infra-souls | leo-copywriter-reviewer-agent-soul | leo-manager-entry | false | leo-copy-reviewing |
| `leo-librarian-builder` | leo-infra-souls | leo-librarian-builder-agent-soul | leo-manager-entry | false | leo-curate-wiki |
| `leo-librarian-reviewer` | leo-infra-souls | leo-librarian-reviewer-agent-soul | leo-manager-entry | false | leo-docs-governance |
| `leo-visual-designer-visual-design-builder` | leo-infra-souls | leo-visual-designer-visual-design-builder-agent-soul | leo-manager-entry | false | leo-visual-design |
| `leo-visual-designer-visual-design-reviewer` | leo-infra-souls | leo-visual-designer-visual-design-reviewer-agent-soul | leo-manager-entry | false | leo-visual-critique-review |
| `leo-ui-design-builder` | leo-infra-souls | leo-ui-design-builder-agent-soul | leo-manager-entry | false | leo-agentic-manager-product-design-ui-prototype-design |
| `leo-ui-design-reviewer` | leo-infra-souls | leo-ui-design-reviewer-agent-soul | leo-manager-entry | false | leo-agentic-manager-product-design-reviewer-critique-review |
| `leo-prototype-builder` | leo-infra-souls | leo-prototype-builder-agent-soul | leo-manager-entry | false | leo-agentic-manager-product-design-ui-prototype-design |
| `leo-prototype-reviewer` | leo-infra-souls | leo-prototype-reviewer-agent-soul | leo-manager-entry | false | leo-agentic-manager-product-design-reviewer-critique-review |

## Dispatch rules

1. The orchestrator (`leo-manager-entry`) reads this registry to discover agents and their capabilities.
2. Each agent reports to `leo-manager-entry` unless overridden by `reports_to` in its manifest.
3. Agents that `can_spawn: true` may dispatch subagents; all other agents are leaf nodes.
4. Agents receive a structured `brief` (per `schemas/handoff.schema.json`) and return a structured `report`.
5. Outside requests in reports are fulfilled by the orchestrator through infra adapters — agents never call adapters directly.

## Soul skill contract

Each agent's full rules live in its soul skill (`skills/leo-*-agent-soul/SKILL.md`). The soul skill must declare:
- Preloaded skills (lane load)
- Rules (what the agent may and may not do)
- Report contract (outcome-first structure per handoff schema)
