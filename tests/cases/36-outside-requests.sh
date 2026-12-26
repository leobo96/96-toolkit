# sourced by tests/run.sh; uses its helpers and variables
echo "== outside requests: only the orchestrator calls adapters; roles hand requests up"
REF="$SRC/plugins/management/skills/routing-doing/references/outside-requests.md"
CTPO="$SRC/plugins/management/agents/manager-entry.md"
for s in 'Outside data' 'Outside requests' 'Outside writes' 'delete' 'more than 5' 'the brief did not name' 'none'; do
  check "the outside-requests rule says: $s" "$(grep -qF -- "$s" "$REF" 2>/dev/null && echo yes)" "yes"
done
check "the orchestrator points at the outside-requests rule" "$(grep -c 'outside-requests' "$CTPO")" "1"
check "the orchestrator agent stays under 10 KB" "$([[ $(wc -c < "$CTPO") -gt 10240 ]] && echo big)" ""
for pair in "product-research/skills/issue-tracker-creating:tracker" "product-research/skills/use-case-prd-to-tracker-work:tracker" "documentation/skills/use-case-write-support-articles:support-inbox"; do
  d="$SRC/plugins/${pair%%:*}/SKILL.md"; al="${pair##*:}"
  for needle in 'Outside requests' 'main session' "\`$al\` dependency"; do
    check "${pair%%:*} says: $needle" "$(grep -qF -- "$needle" "$d" && echo yes)" "yes"
  done
done
check "no agent but the orchestrator has an outside tool other than the browser in its tools line" "$(grep -E '^tools:.*mcp__' "$SRC"/plugins/*/agents/*.md /dev/null | grep -v manager-entry.md | sed -E 's/mcp__claude-in-chrome__\*//g' | grep -E '^[^:]+:tools:.*mcp__' | cut -d: -f1 | tr '\n' ' ')" ""
check "every agent without the browser denies outside tools (disallowedTools: mcp__*)" "$(for f in "$SRC"/plugins/*/agents/*.md; do grep -qE '^tools:.*mcp__claude-in-chrome__\*' "$f" || grep -qE '^disallowedTools:.*mcp__\*' "$f" || echo "$f"; done | grep -v manager-entry.md | tr '\n' ' ')" ""
check "an agent that lists the browser does not also deny outside tools (the deny would block it)" "$(for f in "$SRC"/plugins/*/agents/*.md; do grep -qE '^tools:.*mcp__claude-in-chrome__\*' "$f" && grep -qE '^disallowedTools:.*mcp__' "$f" && echo "$f"; done | tr '\n' ' ')" ""
check "an agent that lists the browser also lists ToolSearch (its tools are deferred)" "$(for f in "$SRC"/plugins/*/agents/*.md; do grep -qE '^tools:.*mcp__claude-in-chrome__\*' "$f" && ! grep -qE '^tools:.*ToolSearch' "$f" && echo "$f"; done | tr '\n' ' ')" ""
for f in "$SRC"/plugins/integrations/skills/*/SKILL.md; do
  srv=$(grep -m1 '^allowed-tools:' "$f" | grep -oE 'mcp__[A-Za-z0-9_-]+__' | head -1)
  [[ -n "$srv" ]] || continue
  check "the orchestrator tools line allows the $srv server of $(basename "$(dirname "$f")")" "$(grep -m1 '^tools:' "$CTPO" | grep -qF -- "$srv*" && echo yes)" "yes"
done
TOOLS=" $(grep -m1 '^tools:' "$CTPO" | sed 's/^tools: *//' | tr ',' ' ') "
missing=""
for pair in "mobbin-design-repo:mcp__mobbin__ mcp__claude_ai_Mobbin__" "refero-design-repo:mcp__refero__"; do
  ops=$(grep -E '^\| (search-patterns|get-pattern) ' "$SRC/plugins/integrations/skills/${pair%%:*}/SKILL.md" | grep -oE '`(refero_[a-z_]+|search_[a-z]+)`' | tr -d '`')
  [[ -n "$ops" ]] || missing+="no-tools-in-${pair%%:*} "
  for prefix in ${pair#*:}; do
    for op in $ops; do [[ "$TOOLS" == *" $prefix$op "* ]] || missing+="$prefix$op "; done
  done
done
check "the orchestrator can call every design repository tool its adapters name" "$missing" ""
check "the orchestrator gets no Mobbin write tool" "$(printf '%s' "$TOOLS" | grep -oE 'mcp__(claude_ai_Mobbin|mobbin)__([*]|(add|create|save)[a-z_]*)' | tr '\n' ' ')" ""
check "every design skill passes the references gate" "$(for s in visual/skills/{visual-designing,use-case-create-web-page,use-case-refresh-web-page,web-design-rules,slide-design-rules,visual-design-builder-agent-soul,visual-direction-agent-soul,visual-design-reviewer-agent-soul} ui-design/skills/{ui-design-rules,prototype-designing,canvas-spec-writing,mockup-builder-agent-soul,prototype-builder-agent-soul,design-flow-agent-soul,mockup-reviewer-agent-soul,prototype-reviewer-agent-soul} documentation/skills/slide-artifact-creating visual/skills/use-case-refresh-site-ui ui-design/skills/{ui-template-building,prototype-planning,component-library-agent-soul,journey-flow-designing,templates-designing,tokens-designing,components-designing,ui-critiquing} visual/skills/visual-critiquing; do { grep -q 'skill: design-repository' "$SRC/plugins/$s/SKILL.md" && grep -q '`design-repository`' "$SRC/plugins/$s/SKILL.md"; } || echo "$s"; done | tr '\n' ' ')" ""
check "no skill outside adapters allowlists an outside tool" "$(grep -lE '^allowed-tools:.*mcp__' "$SRC"/plugins/*/skills/*/SKILL.md | grep -v '/adapters/' | grep -v 'chrome-browsing-claude\|browser-port' | tr '\n' ' ')" ""
for a in ui-design/agents/ux-researcher.md; do
  check "$a asks for outside changes in its report (Outside requests)" "$(grep -qF 'Outside requests' "$SRC/plugins/$a" && echo yes)" "yes"
done
ok
