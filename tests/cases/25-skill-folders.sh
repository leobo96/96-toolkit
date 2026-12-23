# sourced by tests/run.sh; uses its helpers and variables
echo "== skill folders"
# Every plugin lists ./skills/ under .skills and ./commands/ under .commands: with the
# commands key a typed command wins over a same-named skill, so it can dispatch its workflow
for pj in "$SRC"/plugins/*/.claude-plugin/plugin.json; do
  plugin_dir="$(cd "$(dirname "$pj")/.." && pwd)"
  if [[ -d "$plugin_dir/skills" && -n "$(ls -A "$plugin_dir/skills" 2>/dev/null)" ]]; then
    [[ "$(jq -r '.skills | join(",")' "$pj")" == "./skills/" ]] || bad "$(basename "$plugin_dir"): plugin.json .skills must list ./skills/"
  fi
  if [[ -d "$plugin_dir/commands" ]]; then
    [[ "$(jq -r '.commands // [] | join(",")' "$pj")" == "./commands/" ]] || bad "$(basename "$plugin_dir"): plugin.json .commands must list ./commands/"
  fi
done
# Each skill lives directly under its own plugin's skills/ or commands/
for file in "${LEO_SKILL_FILES[@]}"; do
  skill_dir="$(dirname "$file")"
  skill="$(basename "$skill_dir")"
  plugin_dir="$(cd "$skill_dir/../.." && pwd)"
  [[ -f "$plugin_dir/.claude-plugin/plugin.json" ]] || bad "$skill: no plugin manifest in $plugin_dir"
  parent="$(basename "$(dirname "$skill_dir")")"
  [[ "$parent" == "skills" || "$parent" == "commands" ]] || bad "$skill: not a direct child of skills/ or commands/ in its plugin"
done
check "no skill is nested inside another skill" "$(find "$SRC/plugins" -path '*/skills/*/*/SKILL.md' -o -path '*/commands/*/*/SKILL.md' | wc -l | tr -d ' ')" "0"
ok
