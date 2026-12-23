# sourced by tests/run.sh; uses its helpers and variables
echo "== marketplace manifest"
MKT="$SRC/.claude-plugin/marketplace.json"; PJ="$ROOT/.claude-plugin/plugin.json"
ROOT_NAME="$(jq -r '.name' "$PJ")"
ROOT_SOURCE="./plugins/$(basename "$ROOT")"
jq -e . "$MKT" >/dev/null && ok || bad "marketplace.json invalid"
check "marketplace has entry for ROOT plugin" "$(jq -r --arg n "$ROOT_NAME" '.plugins[] | select(.name==$n) | .name' "$MKT")" "$ROOT_NAME"
check "marketplace source resolves to the ROOT plugin" "$(cd "$SRC/$(jq -r --arg n "$ROOT_NAME" '.plugins[] | select(.name==$n) | .source' "$MKT")" && pwd)" "$ROOT"
for plugin_dir in "$SRC"/plugins/*/; do
  plugin="$(basename "$plugin_dir")"; claude_pj="$plugin_dir.claude-plugin/plugin.json"; hermes_pj="${plugin_dir}plugin.json"
  [[ -f "$hermes_pj" ]] || { bad "$plugin has no Hermes plugin.json at the plugin root"; continue; }
  check "$plugin Hermes manifest name matches .claude-plugin" "$(jq -r '.name' "$hermes_pj")" "$(jq -r '.name' "$claude_pj")"
  # no version in what Claude Code reads: a fixed one makes `claude plugin update` skip new commits
  check "$plugin .claude-plugin manifest has no version" "$(jq -r 'has("version")' "$claude_pj")" "false"
  check "$plugin marketplace entry has no version" "$(jq -r --arg n "$plugin" '.plugins[] | select(.name==$n) | has("version")' "$MKT")" "false"
done
