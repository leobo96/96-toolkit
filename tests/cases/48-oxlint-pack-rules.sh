echo "== oxlint pack rules flag the bad fixtures only"
OXLINT_BIN="${OXLINT:-$(command -v oxlint || true)}"
if [ -x "$OXLINT_BIN" ]; then
  pack="$ROOT/oxlint-plugins"
  # rule | file | expected number of reports
  while IFS='|' read -r rule file want; do
    printf '{"plugins":[],"categories":{"correctness":"off"},"jsPlugins":["%s/index.mjs"],"rules":{"plannix/%s":"error"}}' "$pack" "$rule" >"$WORK/ox.json"
    got="$("$OXLINT_BIN" -c "$WORK/ox.json" "$pack/__fixtures__/$rule/$file" -f unix 2>&1 | grep -c "plannix($rule)")"
    check "$rule reports $want in $file" "$got" "$want"
  done <<'CASES'
prefer-array-methods|bad.ts|1
prefer-array-methods|good.ts|0
no-form-proxy-read|bad.ts|4
no-form-proxy-read|good.ts|0
no-import-reexport|bad.ts|2
no-import-reexport|good.ts|0
no-import-reexport|index.ts|0
no-handler-logging|bad.ch.ts|3
no-handler-logging|good.ch.ts|0
no-handler-logging|wiring.ts|0
no-story-meta-title|bad.stories.tsx|1
no-story-meta-title|good.stories.tsx|0
no-db-raw|bad.dynamoRepo.ts|3
no-db-raw|good.dynamoRepo.ts|0
no-db-raw|client.ts|0
CASES
else
  echo "  (skipped: set OXLINT=/path/to/oxlint)"
fi
