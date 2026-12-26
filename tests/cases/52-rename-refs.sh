# sourced by tests/run.sh; uses its helpers and variables
echo "== rename dictionary: ref rows rewrite a skill's own plugin:name, nothing else"
RR="$WORK/refrenames"; mkdir -p "$RR"
printf '%s\n' 'release:ship ship:' 'load engineering:email, documentation:handoff.' 'product-research:refresh-site-ui visual:refresh-site-ui' > "$RR/a.md" # renames-skip
printf '%s\n' 'run /admin:ship, /release:ship or /ship' 'commands/ship/SKILL.md plugins/release/skills/ship/SKILL.md' 'ship the change, skill: ship, skill: shipping, skill `ship`' 'security:sign-off visual:reviewing my-release:ship' 'cache session:email:${id} engineering:email:${id}' > "$RR/b.md" # renames-skip
cp "$RR/b.md" "$RR/b.orig"
python3 "$SRC/scripts/apply-renames.py" "$RR" >/dev/null
check "qualified skill names are rewritten" "$(tr '\n' '|' < "$RR/a.md")" 'release:use-case-ship ship:|load engineering:email-rules, documentation:handoff-giving.|visual:use-case-refresh-site-ui visual:use-case-refresh-site-ui|' # renames-skip
check "commands, paths, prose and other owners stay" "$(diff "$RR/b.orig" "$RR/b.md")" ""
ok
