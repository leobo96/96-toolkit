# sourced by tests/run.sh; uses its helpers and variables
echo "== workflow contract (skills, inputs, outputs, rules holder, manifest paths)"
problems="$(python3 -I "$SRC/tests/workflow-contract.py" "$SRC")"
if [[ -z "$problems" ]]; then ok; else while IFS= read -r line; do bad "$line"; done <<<"$problems"; fi
