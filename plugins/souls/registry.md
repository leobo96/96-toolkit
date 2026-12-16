# Agent registry

Machine-readable index of all agents in the repository. Each agent is defined by a manifest file in `plugins/souls/agents/<agent-name>.md` (validated against `schemas/agent.schema.json`) and a soul skill that holds the full rules.

| Agent | Plugin | Soul skill | Reports to | Can spawn | Preloaded skills |
|---|---|---|---|---|---|
| `manager-entry` | souls | manager-entry-agent-soul | (orchestrator) | true | manager-entry-agent-soul |
| `eng` | souls | eng-agent-soul | manager-entry | false | product-eng-coder-spec-driven, product-eng-coding-principles |
| `eng-reviewer` | souls | eng-reviewer-agent-soul | manager-entry | false | product-eng-reviewer-convention-audit |
| `ux-researcher` | souls | ux-researcher-agent-soul | manager-entry | false | use-case-idea-to-prd, use-case-prd-to-tracker-work |
| `pm-reviewer` | souls | pm-reviewer-agent-soul | manager-entry | false | product-eng-reviewer-convention-audit |
| `ui-designer` | souls | ui-designer-agent-soul | manager-entry | false | agentic-manager-product-design-canvas-spec |
| `ui-designer-reviewer` | souls | ui-designer-reviewer-agent-soul | manager-entry | false | agentic-manager-product-design-reviewer-critique-review |
| `qa` | souls | qa-agent-soul | manager-entry | false | sign-off, pre-launch-sweep |
| `security` | souls | security-agent-soul | manager-entry | false | security-pre-launch-sweep, security-sign-off |
| `platform` | souls | platform-agent-soul | manager-entry | false | ship, promote |
| `dev-ex` | souls | dev-ex-agent-soul | manager-entry | false | domain-dev-ex-add-skills-to-organization |
| `dev-ex-reviewer` | souls | dev-ex-reviewer-agent-soul | manager-entry | false | monorepo-health-check |
| `copywriter-builder` | souls | copywriter-builder-agent-soul | manager-entry | false | copy-building |
| `copywriter-reviewer` | souls | copywriter-reviewer-agent-soul | manager-entry | false | copy-reviewing |
| `librarian-builder` | souls | librarian-builder-agent-soul | manager-entry | false | curate-wiki |
| `librarian-reviewer` | souls | librarian-reviewer-agent-soul | manager-entry | false | docs-governance |
| `visual-designer-visual-design-builder` | souls | visual-designer-visual-design-builder-agent-soul | manager-entry | false | visual-design |
| `visual-designer-visual-design-reviewer` | souls | visual-designer-visual-design-reviewer-agent-soul | manager-entry | false | visual-critique-review |
| `ui-design-builder` | souls | ui-design-builder-agent-soul | manager-entry | false | agentic-manager-product-design-ui-prototype-design |
| `ui-design-reviewer` | souls | ui-design-reviewer-agent-soul | manager-entry | false | agentic-manager-product-design-reviewer-critique-review |
| `prototype-builder` | souls | prototype-builder-agent-soul | manager-entry | false | agentic-manager-product-design-ui-prototype-design |
| `prototype-reviewer` | souls | prototype-reviewer-agent-soul | manager-entry | false | agentic-manager-product-design-reviewer-critique-review |

## Dispatch rules

1. The orchestrator (`manager-entry`) reads this registry to discover agents and their capabilities.
2. Each agent reports to `manager-entry` unless overridden by `reports_to` in its manifest.
3. Agents that `can_spawn: true` may dispatch subagents; all other agents are leaf nodes.
4. Agents receive a structured `brief` (per `schemas/handoff.schema.json`) and return a structured `report`.
5. Outside requests in reports are fulfilled by the orchestrator through infra adapters — agents never call adapters directly.

## Soul skill contract

Each agent's full rules live in its soul skill (`skills/*-agent-soul/SKILL.md`). The soul skill must declare:
- Preloaded skills (lane load)
- Rules (what the agent may and may not do)
- Report contract (outcome-first structure per handoff schema)
