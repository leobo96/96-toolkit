# sourced by tests/run.sh; uses its helpers and variables
echo "== admin skill pointers resolve to a command =="
# A pointer file in admin/skills names a command folder; the target must exist and hold a SKILL.md.
for f in "$SRC"/plugins/admin/skills/*; do
  [[ -f "$f" ]] || continue
  target="$(cat "$f")"
  [[ -f "$SRC/plugins/admin/skills/$target/SKILL.md" ]] || bad "admin skill pointer $(basename "$f") -> '$target' has no SKILL.md"
done
ok
