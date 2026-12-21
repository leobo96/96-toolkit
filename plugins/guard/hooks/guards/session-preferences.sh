#!/usr/bin/env bash
# SessionStart: inject the owner's personal preferences-reading (preferences-reading) as context,
# so they apply from the first turn without depending on a skill call. Silent when the skill is absent.
set -u
dir="$(cd "$(dirname "${BASH_SOURCE[0]}")/../../../admin/skills/preferences-reading" 2>/dev/null && pwd)" || exit 0
file="$dir/SKILL.md"
[[ -f "$file" ]] || exit 0
command -v jq >/dev/null 2>&1 || exit 0
body="$(awk 'BEGIN{n=0} /^---$/{n++; next} n>=2' "$file")"
ref="$dir/references/preferences-reading.md"
[[ -f "$ref" ]] && body="$body

$(cat "$ref")"
jq -n --arg c "Owner's personal preferences-reading (loaded at session start; follow them for every reply and decision):
$body" '{hookSpecificOutput:{hookEventName:"SessionStart",additionalContext:$c}}'
