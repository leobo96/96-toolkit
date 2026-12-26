# sourced by tests/run.sh; uses its helpers and variables
echo "== design builders and reviewers share one set of principles ==="
for a in visual/agents/visual-design-builder visual/agents/visual-design-reviewer ui-design/agents/mockup-builder ui-design/agents/mockup-reviewer ui-design/agents/prototype-reviewer; do
  front=$(awk '/^---$/{n++; next} n==1' "$SRC/plugins/$a.md")
  check "$a preloads the principles" "$(grep -cx '  - foundations-rules' <<<"$front")" 1
  case $a in *reviewer) check "$a preloads the review method" "$(grep -cx '  - reviewing-critique-visual' <<<"$front")" 1 ;; esac
done
check "one skill file holds the dimension weights" "$(grep -rlE '^\|.*Hierarchy.*[0-9]+%|^\| (Surfaces|Hierarchy) .*\| [0-9]+% ' "$SRC"/plugins/*/skills | sed "s#$SRC/plugins/##")" visual/skills/reviewing-critique-visual/references/scoring-and-report.md
