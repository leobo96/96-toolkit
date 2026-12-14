# sourced by tests/run.sh; uses its helpers and variables
echo "== every agent reports, always (a mandatory Reports to line in each agent file, unless it points to its soul skill)"
missing=""
for f in "$SRC"/plugins/*/agents/*.md; do
  grep -q '^Soul:' "$f" && continue
  grep -qE '^\*\*Reports to:\*\* .*Mandatory, always' "$f" || missing+="${f#"$SRC"/} "
done
check "every agent file has a mandatory Reports to line (or points to its soul skill)" "$missing" ""
ok
