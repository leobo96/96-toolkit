# sourced by tests/run.sh; uses its helpers and variables
echo "== repo-neutral orchestrator and git skills"
for file in "$ROOT/agents/ctpo.md" "$(sk releases-releasing)/SKILL.md" "$(sk migration-schema-persisting)/SKILL.md"; do
  grep -n -iE 'plannix|apps/web|apps/plannix|staging|origin/dev' "$file" >/dev/null && bad "$(basename "$(dirname "$file")")/$(basename "$file"): repo-specific literal (plannix, apps/web, apps/plannix, staging, origin/dev)"
done; ok
