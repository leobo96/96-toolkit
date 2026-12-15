# Shared setup and helpers for tests/run.sh (sourced, not executed).
set -u
SRC="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
# Guard plugin (hooks, biome-plugins); no skills/commands of its own
ROOT="$SRC/plugins/leo-repo-guard"
# Constitution plugin carries the four core soft skills
# All plugins that carry skills/commands (no duplication, no symlinks — each skill lives in exactly one)
SKILL_PLUGINS=(
  "$SRC/plugins/leo-repo-shared"
  "$SRC/plugins/leo-repo-shared"
  "$SRC/plugins/leo-repo-management"
  "$SRC/plugins/leo-repo-documentation"
  "$SRC/plugins/leo-repo-administration"
  "$SRC/plugins/leo-repo-product"
  "$SRC/plugins/leo-repo-engineering"
  "$SRC/plugins/leo-repo-product-research"
  "$SRC/plugins/leo-repo-prod-ops"
  "$SRC/plugins/leo-repo-qa"
  "$SRC/plugins/leo-repo-security"
  "$SRC/plugins/leo-repo-dev-ex"
  "$SRC/plugins/leo-repo-platform"
  "$SRC/plugins/leo-manager-entry"
    "$SRC/plugins/leo-repo-visual"
    "$SRC/plugins/leo-repo-ports"
    "$SRC/plugins/leo-repo-use-cases"
)
PASS=0; FAIL=0
WORK="$(mktemp -d)"
trap 'rm -rf "$WORK"' EXIT
sk() {
  local name="$1"
  for p in "${SKILL_PLUGINS[@]}"; do
    local r
    r="$(find "$p/skills" -mindepth 1 -maxdepth 1 -type d -name "$name" 2>/dev/null | head -1)"
    if [[ -z "$r" ]]; then
      r="$(find "$p/commands" -mindepth 1 -maxdepth 1 -type d -name "$name" 2>/dev/null | head -1)"
    fi
    if [[ -n "$r" ]]; then echo "$r"; return; fi
  done
}
LEO_SKILL_FILES=()
for p in "${SKILL_PLUGINS[@]}"; do
  while IFS= read -r f; do LEO_SKILL_FILES+=("$f"); done < <(find "$p/skills" -name SKILL.md 2>/dev/null | sort)
  while IFS= read -r f; do LEO_SKILL_FILES+=("$f"); done < <(find "$p/commands" -name SKILL.md 2>/dev/null | sort)
done
LEO_SKILL_DIRS=(); for f in "${LEO_SKILL_FILES[@]}"; do LEO_SKILL_DIRS+=("$(dirname "$f")/"); done
HOOKS="$SRC/plugins/leo-repo-guard/hooks"
hp() { find "$HOOKS" -name "$1" -type f | head -1; }
ok()   { PASS=$((PASS+1)); }
bad()  { FAIL=$((FAIL+1)); echo "FAIL: $1"; }
check() { if [[ "$2" == "$3" ]]; then ok; else bad "$1 (expected '$3', got '$2')"; fi; }
