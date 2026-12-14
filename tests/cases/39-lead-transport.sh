# sourced by tests/run.sh; uses its helpers and variables
echo "== every agent that can spawn points at the transport protocol (impersonate by default), or points to its soul skill"
missing=""
for f in "$SRC"/plugins/*/agents/*.md; do
  grep -q '^Soul:' "$f" && continue
  grep -qE '^tools:.*\bAgent\b' "$f" || continue
  grep -q '`role-playing` dependency' "$f" && continue
  grep -qi 'never dispatch' "$f" && continue
  missing+="${f#"$SRC"/} "
done
check "every agent with the Agent tool references the role-playing dependency or never dispatches (or points to its soul skill)" "$missing" ""
ok
