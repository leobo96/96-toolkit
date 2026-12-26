# sourced by tests/run.sh; uses its helpers and variables
echo "== skill names follow dev-ex:skills-naming-rules"
pending="$SRC/tests/skill-names-pending.txt"
found=""
for d in "$SRC"/plugins/*/skills/*/; do
  n="$(basename "$d")" p="$(basename "$(dirname "$(dirname "$d")")")"
  case "$n" in
    use-case-*)
      [[ -f "$SRC/plugins/$p/workflows/$n.yml" ]] || found+="skill $p:$n"$'\n' ;;
    *-agent-soul|*-rules|*-*ing) ;;
    *) [[ "$p" == integrations ]] || found+="skill $p:$n"$'\n' ;;
  esac
done
for f in "$SRC"/plugins/admin/commands/*/SKILL.md; do
  c="$(basename "$(dirname "$f")")"
  grep -qE "Load the skill \`[a-z0-9-]+:use-case-$c\`" "$f" || found+="command $c"$'\n'
done
listed="$(grep -vE '^(#|$)' "$pending" | sort)"
found="$(printf '%s' "$found" | sort)"
check "no name outside the rules (rename it, do not list it)" "$(comm -13 <(echo "$listed") <(echo "$found") | tr '\n' ' ')" ""
check "no stale pending entry (delete it)" "$(comm -23 <(echo "$listed") <(echo "$found") | tr '\n' ' ')" ""
ok
