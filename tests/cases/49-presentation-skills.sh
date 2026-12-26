# sourced by tests/run.sh; uses its helpers and variables
echo "== presentation reports use the deck skills ==="
# A workflow whose rules report a presentation depends on both deck skills and
# names the deck skill on the step that builds it.
seen=0
for wf in "$SRC"/plugins/*/workflows/*.yml; do
  p="$(dirname "$(dirname "$wf")")" name="$(basename "$wf" .yml)"
  hit=""
  for s in $(grep -E '^  - skill: ' "$wf" | awk '{print $3}'); do
    [[ -f "$p/skills/$s/SKILL.md" ]] && grep -qi 'presentation artifact' "$p/skills/$s/SKILL.md" && hit=1
  done
  [[ -n "$hit" ]] || continue
  seen=$((seen+1))
  for dep in slide-deck slide-design; do
    grep -qx "  - skill: $dep" "$wf" || bad "$name does not depend on $dep"
  done
  grep -qx '    skill: slide-deck' "$wf" || bad "$name: no workflow step builds the presentation with slide-deck"
done
[[ "$seen" -gt 0 ]] || bad "no presentation workflow found: the check would pass while checking nothing"
ok
