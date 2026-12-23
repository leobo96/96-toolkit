# sourced by tests/run.sh; uses its helpers and variables
echo "== presentation reports use the deck skills ==="
# A use case that reports a presentation depends on both deck skills and names
# the deck skill on the workflow step that builds it.
for f in "$SRC"/plugins/*/skills/use-case-*/SKILL.md; do
  grep -qi 'presentation artifact' "$f" || continue
  name=$(basename "$(dirname "$f")")
  wf="$(dirname "$f")/../../workflows/$name.yml"
  for dep in slide-deck slide-design; do
    grep -qx "    - skill: $dep" "$f" || bad "$name reports a presentation without the $dep dependency"
    grep -qx "  - skill: $dep" "$wf" || bad "$name workflow does not depend on $dep"
  done
  grep -qx '    skill: slide-deck' "$wf" || bad "$name: no workflow step builds the presentation with slide-deck"
done
ok
