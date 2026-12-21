# sourced by tests/run.sh; uses its helpers and variables
echo "== local artifact database"
LDB="$SRC/plugins/integrations/skills/artifact-local-serving/scripts/local-db-server.py"
LROOT="$WORK/local-artifacts"; rm -rf "$LROOT"; mkdir -p "$LROOT/plan"; echo '<!doctype html><title>t</title>' > "$LROOT/plan/index.html"
LOUT="$WORK/local-db.out"; python3 "$LDB" --root "$LROOT" > "$LOUT" 2>&1 & LPID=$!
for _ in 1 2 3 4 5 6 7 8 9 10; do grep -q '^http://127.0.0.1:' "$LOUT" 2>/dev/null && break; sleep 0.3; done
LURL="$(head -1 "$LOUT")"
H=(-H 'X-Local-Db: 1')
check "serves the page" "$(curl -s -o /dev/null -w '%{http_code}' "${LURL}plan/index.html")" "200"
check "a write is saved" "$(curl -s "${H[@]}" -X PUT --data '{"choice":"a","note":"n"}' "${LURL}plan/_db/answers/D1")" '{"ok": true}'
check "the document is a file the session can read" "$(jq -r .choice "$LROOT/plan/db/answers/D1.json" 2>/dev/null)" "a"
check "a read returns the document" "$(curl -s "${H[@]}" "${LURL}plan/_db/answers/D1" | jq -r '.exists,.data.note' | tr '\n' ' ')" "true n "
check "a list returns the ids" "$(curl -s "${H[@]}" "${LURL}plan/_db/answers" | jq -r '[.docs[].id]|join(",")')" "D1"
check "a missing document is exists false" "$(curl -s "${H[@]}" "${LURL}plan/_db/answers/D9" | jq -r .exists)" "false"
check "a write without the header is refused" "$(curl -s -o /dev/null -w '%{http_code}' -X PUT --data '{}' "${LURL}plan/_db/answers/D2")" "403"
check "a bad name is refused" "$(curl -s -o /dev/null -w '%{http_code}' "${H[@]}" -X PUT --data '{}' "${LURL}plan/_db/..%2Fx/D2")" "400"
check "an unknown folder is refused" "$(curl -s -o /dev/null -w '%{http_code}' "${H[@]}" -X PUT --data '{}' "${LURL}nope/_db/answers/D2")" "404"
check "a foreign Host header is refused" "$(curl -s -o /dev/null -w '%{http_code}' -H 'Host: evil.test' "${LURL}plan/index.html")" "403"
check "no CORS preflight answer" "$(curl -s -o /dev/null -w '%{http_code}' -X OPTIONS "${LURL}plan/_db/answers/D1")" "405"
check "a delete removes the file" "$(curl -s "${H[@]}" -X DELETE "${LURL}plan/_db/answers/D1" >/dev/null; [[ -e "$LROOT/plan/db/answers/D1.json" ]] && echo present || echo gone)" "gone"
kill "$LPID" 2>/dev/null; wait "$LPID" 2>/dev/null
