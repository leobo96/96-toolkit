# sourced by tests/run.sh; uses its helpers and variables
echo "== outside requests: only the orchestrator calls adapters; roles hand requests up"
REF="$SRC/plugins/leo-repo-management/skills/leo-shared-routing/references/outside-requests.md"
CTPO="$SRC/plugins/leo-agentic-manager-entry/agents/leo-entry.md"
for s in 'Outside data' 'Outside requests' 'Outside writes' 'delete' 'more than 5' 'the brief did not name' 'none'; do
  check "the outside-requests rule says: $s" "$(grep -qF -- "$s" "$REF" 2>/dev/null && echo yes)" "yes"
done
check "the orchestrator points at the outside-requests rule" "$(grep -c 'outside-requests' "$CTPO")" "1"
check "the orchestrator agent stays under 10 KB" "$([[ $(wc -c < "$CTPO") -gt 10240 ]] && echo big)" ""
for pair in "leo-agentic-manager-product/skills/leo-product-pm-create-tracker-issue:tracker" "leo-agentic-manager-product/skills/leo-product-pm-prd-to-tracker-work:tracker" "leo-agentic-prod-ops/skills/leo-prod-ops-write-support-articles:support-inbox"; do
  d="$SRC/plugins/${pair%%:*}/SKILL.md"; al="${pair##*:}"
  for needle in 'Outside requests' 'main session' "\`$al\` dependency"; do
    check "${pair%%:*} says: $needle" "$(grep -qF -- "$needle" "$d" && echo yes)" "yes"
  done
done
check "no agent but the orchestrator has an outside tool other than the browser in its tools line" "$(grep -E '^tools:.*mcp__' "$SRC"/plugins/*/agents/*.md /dev/null | grep -v leo-ctpo.md | sed -E 's/mcp__claude-in-chrome__\*//g' | grep -E '^[^:]+:tools:.*mcp__' | cut -d: -f1 | tr '\n' ' ')" ""
check "every agent without the browser denies outside tools (disallowedTools: mcp__*)" "$(for f in "$SRC"/plugins/*/agents/*.md; do grep -qE '^tools:.*mcp__claude-in-chrome__\*' "$f" || grep -qE '^disallowedTools:.*mcp__\*' "$f" || echo "$f"; done | grep -v leo-entry.md | tr '\n' ' ')" ""
check "an agent that lists the browser does not also deny outside tools (the deny would block it)" "$(for f in "$SRC"/plugins/*/agents/*.md; do grep -qE '^tools:.*mcp__claude-in-chrome__\*' "$f" && grep -qE '^disallowedTools:.*mcp__' "$f" && echo "$f"; done | tr '\n' ' ')" ""
check "an agent that lists the browser also lists ToolSearch (its tools are deferred)" "$(for f in "$SRC"/plugins/*/agents/*.md; do grep -qE '^tools:.*mcp__claude-in-chrome__\*' "$f" && ! grep -qE '^tools:.*ToolSearch' "$f" && echo "$f"; done | tr '\n' ' ')" ""
for f in "$SRC"/plugins/leo-agentic-manager-entry/skills/*/SKILL.md; do
  srv=$(grep -m1 '^allowed-tools:' "$f" | grep -oE 'mcp__[A-Za-z0-9_-]+__' | head -1)
  [[ -n "$srv" ]] || continue
  check "the orchestrator tools line allows the $srv server of $(basename "$(dirname "$f")")" "$(grep -m1 '^tools:' "$CTPO" | grep -qF -- "$srv*" && echo yes)" "yes"
done
check "no skill outside leo-entry allowlists an outside tool" "$(grep -lE '^allowed-tools:.*mcp__' "$SRC"/plugins/*/skills/*/SKILL.md | grep -v '/leo-entry/' | tr '\n' ' ')" ""
for a in leo-agentic-manager-product/agents/leo-pm.md leo-agentic-prod-ops/agents/leo-product-maintain.md; do
  check "$a asks for outside changes in its report (Outside requests)" "$(grep -qF 'Outside requests' "$SRC/plugins/$a" && echo yes)" "yes"
done
ok
