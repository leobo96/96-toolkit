# sourced by tests/run.sh; uses its helpers and variables
echo "== modules are plugins; each reaches others only through registry aliases"
MOD="$SRC/plugins/management/modules.md"
# independent plugins use no alias, name no module and have no registry entry
INDEPENDENT=" guard "
plugins=$(ls "$SRC/plugins" | grep -v -x -F -f <(printf '%s\n' $INDEPENDENT) | sort)
described=$(grep -oE '^## `[a-z][a-z-]*`' "$MOD" | grep -oE '[a-z][a-z-]*' | sort -u)
check "every plugin is described in the composition root" "$(comm -23 <(printf '%s\n' "$plugins") <(printf '%s\n' "$described") | tr '\n' ' ')" ""
bad=""
for p in "$SRC"/plugins/*; do
  n="$(basename "$p")"; [[ "$n" == management ]] && continue
  defined=$(grep -oE '^\| `[a-z0-9-]+` \|' "$SRC/plugins/management/registry.md" | grep -oE '[a-z0-9-]+' | sort -u)
  used=$(find "$p" -name '*.md' -not -path '*/evals/*' -not -path '*/eval/*' -print0 2>/dev/null | xargs -0 grep -hoE '`[a-z0-9-]+` dependenc(y|ies)' 2>/dev/null | grep -oE '`[a-z0-9-]+`' | tr -d '`' | sort -u)
  undefined=$(comm -13 <(printf '%s\n' "$defined") <(printf '%s\n' "$used") | grep -v '^$' | tr '\n' ' ')
  [[ -z "$undefined" ]] || bad="$bad$n:$undefined"
done
check "every dependency alias a plugin uses is defined in the registry" "$bad" ""

ok
