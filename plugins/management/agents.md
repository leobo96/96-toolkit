# Agent registry

Machine-readable index of all agents in the repository. Each agent is defined by a manifest file in `plugins/<plugin>/agents/<agent-name>.md` (validated against `schemas/agent.schema.json`) and a soul skill that holds the full rules.

| Agent | Plugin | Soul skill | Reports to | Can spawn | Preloaded skills |
|---|---|---|---|---|---|
| `manager-entry` | management | manager-entry-agent-soul | (orchestrator) | true | manager-entry-agent-soul |
| `eng` | engineering | eng-agent-soul | manager-entry | false | spec-driven-coding, principles-coding |
| `eng-reviewer` | engineering | eng-reviewer-agent-soul | manager-entry | false | convention-auditing |
| `product-researcher` | product-research | product-researcher-agent-soul | manager-entry | false | use-case-idea-to-prd, use-case-prd-to-tracker-work |
| `pm-reviewer` | product-research | pm-reviewer-agent-soul | manager-entry | false | convention-auditing |
| `ui-designer` | souls | ui-designer-agent-soul | manager-entry | false | agentic-manager-product-design-canvas-spec |
| `ui-designer-reviewer` | souls | ui-designer-reviewer-agent-soul | manager-entry | false | agentic-manager-product-design-reviewer-critique-review |
| `qa` | qa | qa-agent-soul | manager-entry | false | sign-off, sweep-pre-launch |
| `security` | security | security-agent-soul | manager-entry | false | security-pre-launch-sweep, sign-off-securing |
| `platform` | platform | platform-agent-soul | manager-entry | false | ship, promote |
| `dev-ex` | souls | dev-ex-agent-soul | manager-entry | false | skills-organization-adding |
| `dev-ex-reviewer` | souls | dev-ex-reviewer-agent-soul | manager-entry | false | monorepo-health-check |
| `copywriter-builder` | copywriting | copywriter-builder-agent-soul | manager-entry | false | copy-building |
| `copywriter-reviewer` | copywriting | copywriter-reviewer-agent-soul | manager-entry | false | copy-reviewing |
| `librarian-builder` | documentation | librarian-builder-agent-soul | manager-entry | false | curate-wiki, wiki-guidelines |
| `librarian-reviewer` | documentation | librarian-reviewer-agent-soul | manager-entry | false | docs-governance, wiki-guidelines |
| `visual-design-builder` | visual | visual-design-builder-agent-soul | manager-entry | false | designing-visual |
| `visual-design-reviewer` | visual | visual-design-reviewer-agent-soul | manager-entry | false | reviewing-critique-visual |
| `ui-design-builder` | designing-ui | ui-design-builder-agent-soul | manager-entry | false | agentic-manager-product-design-ui-prototype-design |
| `ui-design-reviewer` | designing-ui | ui-design-reviewer-agent-soul | manager-entry | false | agentic-manager-product-design-reviewer-critique-review |
| `prototype-builder` | designing-ui | prototype-builder-agent-soul | manager-entry | false | agentic-manager-product-design-ui-prototype-design |
| `prototype-reviewer` | designing-ui | prototype-reviewer-agent-soul | manager-entry | false | agentic-manager-product-design-reviewer-critique-review |
| `design-flow` | designing-ui | design-flow-agent-soul | manager-entry | false | designing-prototype, tokens-designing, components-designing, contracts-designing, harness-designing, ux-rules |
| `component-library` | designing-ui | component-library-agent-soul | manager-entry | false | tokens-designing, components-designing, contracts-designing, harness-designing, designing-prototype, ux-rules |
| `ux-researcher` | designing-ui | ux-researcher-agent-soul | manager-entry | false | design-repository-port, designing-prototype, ux-rules |
| `visual-direction` | visual | visual-direction-agent-soul | manager-entry | false | designing-visual, foundations-rules, color-rules, typography-rules, model-designing, reviewing-critique-visual |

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
