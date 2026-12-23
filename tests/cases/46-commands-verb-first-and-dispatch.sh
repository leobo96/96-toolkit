# sourced by tests/run.sh; uses its helpers and variables
echo "== commands: only in admin, verb-first, each running a workflow of its owning plugin"
for d in "$SRC"/plugins/*/commands; do
  [[ "$d" == "$SRC/plugins/admin/commands" || ! -d "$d" ]] || bad "commands live in the admin plugin only: ${d#$SRC/}"
done
for f in "$SRC"/plugins/admin/commands/*/SKILL.md; do
  name="$(basename "$(dirname "$f")")"
  [[ "-$name-" =~ ing- ]] && bad "command $name uses a verb-ing form; name it verb-first"
  ref="$(grep -oE 'Load the skill `[a-z0-9-]+:[a-z0-9-]+`' "$f" | sed -E 's/.*`(.*)`/\1/')"
  plugin="${ref%:*}" skill="${ref#*:}"
  s="$SRC/plugins/$plugin/skills/$skill/SKILL.md"
  [[ -n "$ref" && -f "$s" ]] || { bad "command $name names no existing skill"; continue; }
  [[ -f "$SRC/plugins/$plugin/workflows/use-case-$name.yml" ]] || bad "command $name has no $plugin/workflows/use-case-$name.yml"
  grep -qF "\`../../workflows/use-case-$name.yml\`" "$s" || bad "skill $plugin/$skill does not run use-case-$name.yml"
done
dupes="$(grep -hoE 'Load the skill `[a-z0-9:-]+`' "$SRC"/plugins/admin/commands/*/SKILL.md | sort | uniq -d | tr '\n' ' ')"
check "no two commands load the same skill" "$dupes" ""
for s in "$SRC"/plugins/*/skills/*/SKILL.md; do
  n="$(grep -oE '\.\./\.\./workflows/use-case-[a-z0-9-]+\.yml' "$s" | sort -u | wc -l | tr -d ' ')"
  [[ "$n" -le 1 ]] || bad "${s#$SRC/} runs $n workflows"
done
ok
