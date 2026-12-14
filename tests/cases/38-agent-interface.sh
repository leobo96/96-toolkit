# sourced by tests/run.sh; uses its helpers and variables
echo "== every agent file carries the interface contract (Scope/Lanes/Brief/Never/Report/Handoff, in order), or points to its soul skill"
missing=""
for f in "$SRC"/plugins/*/agents/*.md; do
  grep -q '^Soul:' "$f" && continue
  sections="$(grep -E '^## (Scope|Lanes|Brief|Never|Report|Handoff)$' "$f" | tr '\n' ' ')"
  [[ "$sections" == "## Scope ## Lanes ## Brief ## Never ## Report ## Handoff " ]] || missing+="${f#"$SRC"/}:sections "
  grep -qE '^\*\*Reports to:\*\* .*Mandatory, always' "$f" || missing+="${f#"$SRC"/}:reports-to "
  grep -q '^Lane-load:' "$f" || missing+="${f#"$SRC"/}:lane-load "
  brief="$(awk '/^## Brief$/{on=1;next} /^## /{on=0} on' "$f")"
  grep -q '^- \*\*' <<<"$brief" || missing+="${f#"$SRC"/}:brief-fields "
  grep -q 'blocked' <<<"$brief" || missing+="${f#"$SRC"/}:brief-blocked "
  report="$(awk '/^## Report$/{on=1;next} /^## /{on=0} on' "$f")"
  grep -q '^- \*\*Outcome:\*\*' <<<"$report" || missing+="${f#"$SRC"/}:report-outcome "
done
check "every agent file has the mandatory interface sections (or points to its soul skill)" "$missing" ""
ok
