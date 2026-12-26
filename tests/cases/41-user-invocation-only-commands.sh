# sourced by tests/run.sh; uses its helpers and variables
echo "== user invocation only on commands =="
# Commands live in the commands/ folder of the plugin that owns the capability.
CMD_FILES=("$SRC"/plugins/*/commands/*/SKILL.md)
# 1. Every command must have disable-model-invocation: true
for f in "${CMD_FILES[@]}"; do
  [[ -f "$f" ]] || continue
  grep -qxF 'disable-model-invocation: true' "$f" || bad "command $(basename "$(dirname "$f")") missing disable-model-invocation: true"
done
# 2. Build the set of skill names referenced by command aliases
alias_skills=""
while IFS= read -r s; do
  alias_skills="$alias_skills $s"
done < <(for f in "${CMD_FILES[@]}"; do
  [[ -f "$f" ]] || continue
  grep -oE 'alias for the `[a-z0-9-]+` skill' "$f" 2>/dev/null | sed -E 's/.*`([a-z0-9-]+)`.*/\1/'
done | sort -u)
# 3. No skill may have disable-model-invocation: true (frontmatter only), unless a command aliases it
for f in "$SRC"/plugins/*/skills/*/SKILL.md; do
  [[ -f "$f" ]] || continue
  dir="$(basename "$(dirname "$f")")"
  plugin="$(basename "$(dirname "$(dirname "$(dirname "$f")")")")"
  echo " $alias_skills " | grep -q " $dir " && continue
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
    bad "skill $plugin/$dir has disable-model-invocation: true outside a command"
  fi
done
# 4. Every skill must declare user-invocable: false (model-invokable, not user-invokable)
for f in "$SRC"/plugins/*/skills/*/SKILL.md; do
  [[ -f "$f" ]] || continue
  dir="$(basename "$(dirname "$f")")"
  plugin="$(basename "$(dirname "$(dirname "$(dirname "$f")")")")"
  # typed by the person as /triage-inbox, and also loaded by the model
  [[ "$plugin/$dir" == triage/use-case-triage-inbox ]] && continue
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
    if $in_frontmatter && [[ "$line" == "user-invocable: false" ]]; then
      found=true
      break
    fi
  done < "$f"
  if ! $found; then
    bad "skill $plugin/$dir missing user-invocable: false"
  fi
done
ok
