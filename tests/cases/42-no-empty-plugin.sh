# sourced by tests/run.sh; uses its helpers and variables
echo "== every plugin holds content =="
# A plugin is a feature slice: it must carry at least one skill, command, agent, workflow or hook.
for d in "$SRC"/plugins/*/; do
  name=$(basename "$d")
  found=$(find "$d" \( -path '*/skills/*/SKILL.md' -o -path '*/commands/*/SKILL.md' -o -path '*/agents/*.md' -o -path '*/workflows/*.yml' -o -path '*/hooks/*' -o -path '*/biome-plugins/*' \) 2>/dev/null | head -1)
  [[ -n "$found" ]] || bad "plugin $name is empty: add its first skill or delete it"
done
ok
