# sourced by tests/run.sh; uses its helpers and variables
echo "== generated index and leo.py CLI (discovery for agents outside the harness)"
python3 "$SRC/scripts/leo-build-index.py" --check >/dev/null 2>&1
check "leo-index.json is not stale" "$?" "0"
check "resolve a capability alias names the role agent" \
  "$(python3 "$SRC/scripts/leo.py" resolve coder | head -1)" \
  "coder (capability, optional) -> agent leo-eng in leo-agentic-manager-product (role)"
check "resolve a knowledge alias names the skill path" \
  "$(python3 "$SRC/scripts/leo.py" resolve visual-color | tail -1)" \
  "plugins/leo-repo-visual/skills/leo-repo-visual-color-rules/SKILL.md"
python3 "$SRC/scripts/leo.py" resolve no-such-alias >/dev/null 2>&1
check "unknown alias exits non-zero" "$([[ $? -ne 0 ]] && echo fail)" "fail"
check "list --type capability excludes knowledge aliases" \
  "$(python3 "$SRC/scripts/leo.py" list --type capability | grep -c '^visual-color' || true)" "0"
check "list --type knowledge excludes capability aliases" \
  "$(python3 "$SRC/scripts/leo.py" list --type knowledge | grep -c '^coder' || true)" "0"
check "resolve --json is parseable and carries the target path" \
  "$(python3 "$SRC/scripts/leo.py" resolve coder --json | python3 -c 'import json,sys; print(json.load(sys.stdin)["target_path"])')" \
  "plugins/leo-agentic-manager-product/agents/leo-eng.md"
