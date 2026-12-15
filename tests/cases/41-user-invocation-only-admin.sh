# sourced by tests/run.sh; uses its helpers and variables
echo "== user invocation only on admin commands =="
ADMIN_COMMANDS_DIR="$SRC/plugins/leo-infra-administration/commands"
# 1. Every admin command skill must have disable-model-invocation: true
for f in "$ADMIN_COMMANDS_DIR"/*/SKILL.md; do
  [[ -f "$f" ]] || continue
  grep -qxF 'disable-model-invocation: true' "$f" || bad "admin command $(basename "$(dirname "$f")") missing disable-model-invocation: true"
done
# 2. Build set of skill names referenced by admin command aliases (avoid subshell)
alias_skills=""
while IFS= read -r s; do
  alias_skills="$alias_skills $s"
done < <(for f in "$ADMIN_COMMANDS_DIR"/*/SKILL.md; do
  [[ -f "$f" ]] || continue
  grep -oE '`leo-[a-z0-9-]+`' "$f" 2>/dev/null | sed 's/`//g'
done | sort -u)
# 3. No non-admin skill may have disable-model-invocation: true (only in frontmatter, not code blocks)
#    unless it's aliased by an admin command
for f in "$SRC"/plugins/*/skills/*/SKILL.md; do
  [[ -f "$f" ]] || continue
  # Resolve symlinks so admin command aliases via skills/ are excluded too
  real_f="$(readlink -f "$f" 2>/dev/null || echo "$f")"
  case "$real_f" in
    "$ADMIN_COMMANDS_DIR"/*) continue ;;
  esac
  dir="$(basename "$(dirname "$f")")"
  plugin="$(basename "$(dirname "$(dirname "$f")")")"
  # Skip the admin commands/skills plugin entirely
  [[ "$plugin" == "leo-infra-administration" ]] && continue
  # Skip skills aliased by admin commands
  echo " $alias_skills " | grep -q " $dir " && continue
  # Check only frontmatter lines (between the first two --- markers), not code blocks
  in_frontmatter=false
  found=false
  while IFS= read -r line; do
    if [[ "$line" == "---" ]]; then
      if $in_frontmatter; then
        break
      else
        in_frontmatter=true
        continue
      fi
    fi
    if $in_frontmatter && [[ "$line" == "disable-model-invocation: true" ]]; then
      found=true
      break
    fi
  done < "$f"
  if $found; then
    bad "non-admin skill $plugin/$dir has disable-model-invocation: true outside admin commands"
  fi
done
ok
