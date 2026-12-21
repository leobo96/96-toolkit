# sourced by tests/run.sh; uses its helpers and variables
echo "== registry"
REG="$SRC/plugins/management/registry.md"
# prints one problem per line; empty output means every registry row resolves
registry_problems() {
python3 - "$SRC" <<'PY'
import re,glob,os,sys
src=sys.argv[1]; reg=src+'/plugins/management/registry.md'
if not os.path.isfile(reg): print("registry.md missing"); sys.exit()
def target_ok(p,n):
    base=f'{src}/plugins/{p}'
    return os.path.isdir(f'{base}/skills/{n}') or os.path.isdir(f'{base}/commands/{n}') or os.path.isfile(f'{base}/agents/{n}.md')
rows={}
for l in open(reg):
    m=re.match(r'\| `([^`]+)` \| (capability|knowledge) \| `([^`]+)` \| (`[^`]+`|-) \| (required|optional) \|',l)
    if m:
        a,t,p,n,need=m.groups()
        if a in rows: print("alias twice: "+a)
        rows[a]=(t,p,n.strip('`'),need)
# module kinds are declared once, in the modules.md headings
kinds={}
mod=src+'/plugins/management/modules.md'
for l in open(mod):
    m=re.match(r'## `([a-z-]+)` \((role|library|enforced)\)',l)
    if m: kinds[m.group(1)]=m.group(2)
for a,(t,p,n,need) in rows.items():
    if n=='-' or not target_ok(p,n):
        print(f"target missing: {a} -> {p}/{n}")
    # a capability into a role module names the agent interface, never a skill
    # (a role module may host both an agent and skills)
    if t=='capability' and kinds.get(p)=='role' and not os.path.isfile(f'{src}/plugins/{p}/agents/{n}.md') and not os.path.isdir(f'{src}/plugins/{p}/skills/{n}'):
        print(f"capability bypass: {a} -> {p}/{n} (role module, target is not an agent)")
    if p not in kinds:
        print(f"module kind undeclared: {p} (alias {a})")
PY
}
PROBLEMS="$(registry_problems)"
check "every registry target exists" "$(printf '%s' "$PROBLEMS" | grep -E '^target missing' | tr '\n' ';')" ""
check "no alias resolves to two targets" "$(printf '%s' "$PROBLEMS" | grep -E '^alias twice' | tr '\n' ';')" ""
check "capability aliases into role modules target the agent" "$(printf '%s' "$PROBLEMS" | grep -E '^capability bypass' | tr '\n' ';')" ""
check "every alias target plugin declares its module kind" "$(printf '%s' "$PROBLEMS" | grep -E '^module kind undeclared' | tr '\n' ';')" ""
# the vocabulary lives in the integrations plugin
check "vocabulary skill lives in the integrations plugin" "$(test -d "$SRC/plugins/integrations/skills/vocabulary-port" || echo missing)" ""
# wiki/ is excluded: it is a derived app (node_modules, dist, generated data), not registry prose
check "the old vocabulary skill name is gone" "$(grep -rl 'shared-repo-concepts' "$SRC" --include=* --exclude-dir=wiki 2>/dev/null | grep -vE '/(CHANGELOG\.md|\.git/|docs/raw_sources/(superpowers|dependency-map|audit-|REORG|plugin-reorg|role-mismatch|skills\.md))' | grep -v 'tests/cases/34-registry.sh' | grep -vE 'scripts/(renames\.tsv|move_skills\.sh)' | tr '\n' ';')" ""
# the independent plugins use no alias and name no other plugin
for pdir in "$SRC"/plugins/*; do
  pl="$(basename "$pdir")"
  if [[ "$pl" == guard ]]; then
    check "$pl is independent: no skills, no alias, no other plugin named" "$(ls "$pdir/skills" 2>/dev/null; grep -rlE '[a-z0-9-]+` dependenc(y|ies)|`(management|common|product|qa|security|platform|dev-ex|documentation|admin|integrations|souls|visual|designing-ui|copywriting|engineering|application|product-research)`' "$pdir" --include=*.md --include=*.sh --include=*.json 2>/dev/null | grep -v biome-plugins/__fixtures__)" ""
  fi
done
# no plugin outside the registry names another plugin or one of its skills, agents or commands
# (exceptions: the admin commands and the pairs in tests/registry-name-allowlist.txt)
check "no plugin outside the registry names another plugin or skill" "$(python3 "$SRC/tests/registry-name-scan.py" "$SRC" | cut -f2,3 | tr '\n' ';')" ""
# every adapter a contract skill names exists in the integrations plugin (adapters are named <capability>-<host>)
check "every adapter named in a contract skill exists" "$(grep -rhoE '(tracker|support-inbox|error-monitor|analytics|artifact)-(linear|intercom|sentry|posthog|claude|local)' "$SRC"/plugins/integrations/skills/tracker-port/SKILL.md "$SRC"/plugins/integrations/skills/support-inbox-port/SKILL.md "$SRC"/plugins/integrations/skills/error-monitor-port/SKILL.md "$SRC"/plugins/integrations/skills/artifact-port/SKILL.md | sort -u | while read -r n; do [[ -d "$SRC/plugins/integrations/skills/$n" ]] || printf '%s ' "$n"; done)" ""
ok
