# sourced by tests/run.sh; uses its helpers and variables
echo "== rename dictionary: ref rows rewrite skill references, never commands"
RR="$WORK/refrenames"; mkdir -p "$RR"
printf '%s\n' 'release:ship ship:' 'see skills/ship/SKILL.md' '    skill: ship' '- skill `ship`' > "$RR/a.md" # renames-skip
printf '%s\n' 'run /admin:ship or /ship' 'commands/ship/SKILL.md' 'ship the change, skill: shipping' >> "$RR/a.md" # renames-skip
python3 "$SRC/scripts/apply-renames.py" "$RR" >/dev/null
check "skill references are rewritten" "$(sed -n 1,4p "$RR/a.md" | tr '\n' '|')" 'release:use-case-ship ship:|see skills/use-case-ship/SKILL.md|    skill: use-case-ship|- skill `use-case-ship`|' # renames-skip
check "commands and prose stay" "$(sed -n 5,7p "$RR/a.md" | tr '\n' '|')" 'run /admin:ship or /ship|commands/ship/SKILL.md|ship the change, skill: shipping|' # renames-skip
ok
