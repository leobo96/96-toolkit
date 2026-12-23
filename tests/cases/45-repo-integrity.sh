# sourced by tests/run.sh; uses its helpers and variables
echo "== repo integrity: conflict markers, dead skill references, renames, workflow YAML"
check "repo integrity" "$(python3 "$SRC/tests/repo-integrity.py" "$SRC" | tr '\n' ';')" ""
