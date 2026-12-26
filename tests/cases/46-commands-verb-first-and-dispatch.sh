# sourced by tests/run.sh; uses its helpers and variables
echo "== commands: only in admin, verb-first, each running the workflow of its own name"
for d in "$SRC"/plugins/*/commands; do
  [[ "$d" == "$SRC/plugins/admin/commands" || ! -d "$d" ]] || bad "commands live in the admin plugin only: ${d#$SRC/}"
done
for f in "$SRC"/plugins/admin/commands/*/SKILL.md; do
  name="$(basename "$(dirname "$f")")"
  [[ "-$name-" =~ ing- ]] && bad "command $name uses a verb-ing form; name it verb-first"
  p="$(grep -oE "Run the \`use-case-$name\` workflow of the \`[a-z0-9-]+\` plugin" "$f" | sed -E 's/.*of the `([a-z0-9-]+)` plugin/\1/')"
  [[ -n "$p" && -f "$SRC/plugins/$p/workflows/use-case-$name.yml" ]] || bad "command $name runs no existing use-case-$name workflow"
done
ok
