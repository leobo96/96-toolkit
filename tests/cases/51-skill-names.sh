# sourced by tests/run.sh; uses its helpers and variables
echo "== skill names follow dev-ex:skills-naming-rules"
pending="$SRC/tests/skill-names-pending.txt"
found=""
for d in "$SRC"/plugins/*/skills/*/; do
  n="$(basename "$d")" p="$(basename "$(dirname "$(dirname "$d")")")"
  case "$n" in
    use-case-*) found+="skill $p:$n"$'\n' ;;
    *-agent-soul|*-rules|*-*ing) ;;
    *) [[ "$p" == integrations ]] || found+="skill $p:$n"$'\n' ;;
  esac
done
found="$(printf '%s' "$found" | sort)"
listed="$(grep -vE '^(#|$)' "$pending" | sort)"
found="$(printf '%s' "$found" | sort)"
check "no name outside the rules (rename it, do not list it)" "$(comm -13 <(echo "$listed") <(echo "$found") | tr '\n' ' ')" ""
check "no stale pending entry (delete it)" "$(comm -23 <(echo "$listed") <(echo "$found") | tr '\n' ' ')" ""
unreached=""
for w in "$SRC"/plugins/*/workflows/*.yml; do
  n="$(basename "$w" .yml)"
  grep -rlE --include=SKILL.md --include='*.yml' -- "$n([^a-z0-9-]|$)" "$SRC"/plugins/*/skills "$SRC"/plugins/*/workflows "$SRC"/plugins/admin/commands | grep -vxF "$w" | grep -q . || unreached+="$n "
done
check "every workflow is linked by a command, a skill or another workflow" "$unreached" ""
check "no workflow step or dependency names a workflow as a skill" "$(grep -lE '^[[:space:]]*-?[[:space:]]*skill: use-case-' "$SRC"/plugins/*/workflows/*.yml "$SRC"/plugins/*/skills/*/SKILL.md | tr '\n' ' ')" ""
listed_wf="$(awk '/^## `/{m=$2; gsub(/`/,"",m)} /^- workflow `/{n=$3; gsub(/`/,"",n); print m "/" n}' "$SRC/plugins/management/modules.md" | sort)"
real_wf="$(for w in "$SRC"/plugins/*/workflows/*.yml; do d="${w%/workflows/*}"; n="$(basename "$w" .yml)"; echo "${d##*/}/$n"; done | sort)"
check "the module map lists every workflow under its plugin, and no other" "$(comm -3 <(echo "$listed_wf") <(echo "$real_wf") | tr '\n\t' '  ')" ""
ok
