# sourced by tests/run.sh; uses its helpers and variables
echo "== commands: verb-first names, one use-case workflow each"
for f in "$SRC"/plugins/*/commands/*/SKILL.md; do
  [[ -f "$f" ]] || continue
  plugin_dir="${f%/commands/*}"
  name="$(basename "$(dirname "$f")")"
  [[ "-$name-" =~ ing- ]] && bad "command $name uses a verb-ing form; name it verb-first"
  [[ -f "$plugin_dir/workflows/use-case-$name.yml" ]] || bad "command $name has no workflows/use-case-$name.yml"
  grep -qF "\`../../workflows/use-case-$name.yml\`" "$f" || bad "command $name does not dispatch use-case-$name.yml"
done
ok
