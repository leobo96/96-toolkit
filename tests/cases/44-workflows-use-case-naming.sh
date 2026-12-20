# sourced by tests/run.sh; uses its helpers and variables
echo "== all workflows use-case-* naming ==="
# All workflow files under plugins/*/workflows/ must be named use-case-*.yml
for f in "$SRC"/plugins/*/workflows/*.yml; do
  name=$(basename "$f")
  if [[ ! "$name" =~ ^use-case-.*\.yml$ ]] && [[ -f "$f" ]]; then
    bad "workflow not named use-case-*: ${f#$SRC/}"
  fi
done
# Ensure no .yaml files exist in workflows (only .yml)
yaml_count=$(find "$SRC"/plugins -name "*.yaml" -path "*workflows*" 2>/dev/null | wc -l)
[[ $yaml_count -eq 0 ]] || bad "found .yaml files in workflows (should be .yml): $(find "$SRC"/plugins -name "*.yaml" -path '*workflows*')"
ok