#!/bin/bash
cd /Users/leobo/Desktop/Repos/96-toolkit

# Update registry.md
for skill in add-content bugfix create-feature refactor refresh-ui review-only write-docs write-support-articles backport hotfix promote retarget-branch ship prd-to-tracker-work product-flow-coordination idea-to-prd plan-my-cycle nonprod-error-triage prod-error-triage prod-error-resolution triage-dependabot triage-inbox triage-pr-comments; do
  sed -i "" "s/use-case-$skill/run-$skill/g" plugins/management/registry.md
done

# Update admin-tools skills references
sed -i "" 's/use-case-triage-pr-comments/run-triage-pr-comments/g' plugins/admin-tools/skills/triage-pr-comments/SKILL.md
sed -i "" 's/use-case-prod-error-triage/run-prod-error-triage/g' plugins/admin-tools/skills/triage-sentry-prod/SKILL.md
sed -i "" 's/use-case-triage-dependabot/run-triage-dependabot/g' plugins/admin-tools/skills/triage-dependabot/SKILL.md
sed -i "" 's/use-case-triage-inbox/run-triage-inbox/g' plugins/admin-tools/skills/triage-inbox/SKILL.md
sed -i "" 's/use-case-nonprod-error-triage/run-nonprod-error-triage/g' plugins/admin-tools/skills/triage-sentry-nonprod/SKILL.md

# Update plan-my-cycle
sed -i "" 's/use-case-plan-my-cycle/run-plan-my-cycle/g' plugins/product-research/commands/plan-my-cycle/SKILL.md

echo "Done"