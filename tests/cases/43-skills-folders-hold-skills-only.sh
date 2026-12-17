# sourced by tests/run.sh; uses its helpers and variables
echo "== skills folders hold skills only =="
# A skills/ folder holds one folder per skill. A loose file there is a pointer: a second home that drifts.
for f in "$SRC"/plugins/*/skills/*; do
  [[ -d "$f" ]] || bad "loose file in a skills folder: ${f#"$SRC"/} (a skill is a folder with a SKILL.md)"
done
ok
