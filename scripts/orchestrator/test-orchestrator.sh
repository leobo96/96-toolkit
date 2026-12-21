#!/usr/bin/env bash
# Behavioral tests for the executable orchestrator (coder slice).
# Exercises the actual eng impersonation end-to-end: size -> gate -> execute -> report -> validate.
# Usage: bash scripts/orchestrator/test-orchestrator.sh
set -u
ROOT=$(cd "$(dirname "$0")/../.." && pwd)
ORCH="$ROOT/scripts/orchestrator/orchestrator.py"
EXEC="$ROOT/scripts/orchestrator/eng_executor.py"
PLANS="$ROOT/.cache/plans"
PASS=0; FAIL=0
ok()  { PASS=$((PASS+1)); echo "ok   $1"; }
bad() { FAIL=$((FAIL+1)); echo "BAD  $1"; }

mkdir -p "$PLANS"

# --- fixture: valid plan with budget ---
VALID_PLAN="$PLANS/test-valid-plan.md"
cat > "$VALID_PLAN" <<'EOF'
# Test plan

## Summary
Build a greet feature in one module.

## Budget
budget: 1 subagent, 30 min, 5 files max

## Architecture + 1 alternative
- Primary: single coder, eng lane
- Alternative: two coders in parallel (not used)

## Behavior change
Adds a greet function that returns a greeting string.

## Tests
Write one spec; run it.

## PR split
One PR.
EOF

# --- fixture: plan without budget ---
NOBUDGET_PLAN="$PLANS/test-no-budget-plan.md"
cat > "$NOBUDGET_PLAN" <<'EOF'
# Test plan without budget

## Summary
Something.

## Architecture + 1 alternative
None.
EOF

echo "== sizing =="
out=$(python3 "$ORCH" size "build a new feature")
echo "$out" | python3 -c "import json,sys;d=json.load(sys.stdin);assert d['tier']=='M', d" >/dev/null 2>&1 && ok "build request sizes to tier M" || bad "build request should size to tier M (got: $out)"

out=$(python3 "$ORCH" size "fix a typo in copy")
echo "$out" | python3 -c "import json,sys;d=json.load(sys.stdin);assert d['tier']=='S', d" >/dev/null 2>&1 && ok "typo/copy request sizes to tier S" || bad "typo/copy request should size to tier S (got: $out)"

echo "== planning gate: coder dispatch without plan is blocked =="
out=$(python3 "$ORCH" dispatch coder "build a feature" 2>&1)
echo "$out" | python3 -c "import json,sys;d=json.load(sys.stdin);assert d.get('blocked'), d" >/dev/null 2>&1 && ok "coder dispatch without plan is blocked" || bad "coder dispatch without plan should be blocked (got: $out)"

echo "== planning gate: plan without budget is blocked =="
out=$(python3 "$ORCH" dispatch coder "build a feature" --plan "$NOBUDGET_PLAN" 2>&1)
echo "$out" | python3 -c "import json,sys;d=json.load(sys.stdin);assert d.get('blocked') and 'budget' in d['blocked'].lower(), d" >/dev/null 2>&1 && ok "coder dispatch with plan lacking budget is blocked" || bad "plan without budget should be blocked (got: $out)"

echo "== planning gate: plan with budget passes =="
out=$(python3 "$ORCH" dispatch coder "build a feature" --plan "$VALID_PLAN" --acceptance "files exist" "checks pass" 2>&1)
echo "$out" | python3 -c "
import json,sys
d=json.load(sys.stdin)
assert d.get('transport')=='impersonate', d
assert d.get('target')=='eng', d
assert d.get('plugin')=='engineering', d
assert d.get('lane_skills')==['spec-driven-coding','principles-coding'], d
assert d.get('brief',{}).get('agent')=='eng', d
assert d.get('brief',{}).get('task')=='build a feature', d
" >/dev/null 2>&1 && ok "coder dispatch with budget plan produces valid impersonate brief" || bad "dispatch with budget plan should produce valid brief (got: $out)"

echo "== run: full flow, tier M coder request with plan =="
out=$(python3 "$ORCH" run "build a new feature" --plan "$VALID_PLAN" 2>&1)
echo "$out" | python3 -c "
import json,sys
d=json.load(sys.stdin)
assert d.get('tier')=='M', d
assert d.get('dispatch',{}).get('transport')=='impersonate', d
assert d.get('dispatch',{}).get('target')=='eng', d
assert d.get('report',{}).get('status') in ('done','partial','blocked'), d
assert d.get('report',{}).get('outcome'), d
assert d.get('report_valid') is True, d
" >/dev/null 2>&1 && ok "run flow executes eng impersonation and produces valid report" || bad "run flow should execute eng and produce valid report (got: $out)"

echo "== run: tier S request handled directly =="
out=$(python3 "$ORCH" run "fix a typo" 2>&1)
echo "$out" | python3 -c "import json,sys;d=json.load(sys.stdin);assert d.get('handled')=='tier-s-direct', d" >/dev/null 2>&1 && ok "tier S request handled directly" || bad "tier S should be handled directly (got: $out)"

echo "== run: tier M coder without plan is blocked =="
out=$(python3 "$ORCH" run "build a new feature" 2>&1)
echo "$out" | python3 -c "import json,sys;d=json.load(sys.stdin);assert d.get('blocked') and d.get('gate')=='planning', d" >/dev/null 2>&1 && ok "run flow blocks coder without plan" || bad "run flow should block coder without plan (got: $out)"

echo "== alias resolution: coder -> eng in engineering =="
out=$(python3 "$ORCH" dispatch coder "x" --plan "$VALID_PLAN" 2>&1)
echo "$out" | python3 -c "
import json,sys
d=json.load(sys.stdin)
assert d.get('target')=='eng', d
assert d.get('plugin')=='engineering', d
" >/dev/null 2>&1 && ok "coder alias resolves to eng in engineering" || bad "coder alias should resolve to eng/engineering (got: $out)"

echo "== unknown alias is blocked =="
out=$(python3 "$ORCH" dispatch nope "x" --plan "$VALID_PLAN" 2>&1)
echo "$out" | python3 -c "import json,sys;d=json.load(sys.stdin);assert d.get('blocked'), d" >/dev/null 2>&1 && ok "unknown alias is blocked" || bad "unknown alias should be blocked (got: $out)"

echo "== execute: eng impersonation from a brief produces valid report =="
BRIEF="$PLANS/test-brief.json"
cat > "$BRIEF" <<'EOF'
{"agent":"eng","task":"add a greet function","acceptance_criteria":["returns a greeting string","is testable"],"context":{"plan":".cache/plans/test-valid-plan.md","tier":"M"}}
EOF
WORK="$PLANS/test-execute-work"
rm -rf "$WORK"; mkdir -p "$WORK"
out=$(python3 "$ORCH" execute --brief "$BRIEF" --work-dir "$WORK" 2>&1)
echo "$out" | python3 -c "
import json,sys
d=json.load(sys.stdin)
assert d.get('status') in ('done','partial','blocked'), d
assert d.get('outcome'), d
assert isinstance(d.get('changed'), list), d
assert isinstance(d.get('checks'), list), d
assert d.get('report_valid') is True, d
assert len(d.get('changed', [])) > 0, 'eng should have changed files'
assert any('test' in c['name'].lower() for c in d.get('checks', [])), 'eng should run a test check'
" >/dev/null 2>&1 && ok "eng impersonation produces valid report with changed files and test checks" || bad "eng execution should produce valid report (got: $out)"

echo "== execute: eng does not make outside requests directly =="
echo "$out" | python3 -c "
import json,sys
d=json.load(sys.stdin)
assert d.get('outside_requests', []) == [], 'eng should not make outside requests directly (got: %r)' % d.get('outside_requests')
" >/dev/null 2>&1 && ok "eng makes no outside requests directly" || bad "eng should not make outside requests directly (got: $out)"

echo "== execute: report conforms to handoff schema =="
echo "$out" | python3 -c "
import json,sys
d=json.load(sys.stdin)
# Required fields per schemas/handoff.schema.json report
assert 'status' in d, 'missing status'
assert 'outcome' in d, 'missing outcome'
for c in d.get('checks', []):
    assert 'name' in c and 'result' in c, f'check missing name/result: {c}'
    assert c['result'] in ('pass','fail','skipped','not_run'), f'invalid result: {c}'
for r in d.get('outside_requests', []):
    assert 'port' in r and 'operation' in r, f'outside_request missing port/operation: {r}'
" >/dev/null 2>&1 && ok "report conforms to handoff schema structure" || bad "report should conform to handoff schema (got: $out)"

echo "== fulfill: orchestrator fulfills outside_requests, validates report first =="
REPORT="$PLANS/test-report.json"
cat > "$REPORT" <<'EOF'
{"status":"done","outcome":"built feature","changed":["src/a.ts"],"checks":[{"name":"spec run","result":"pass","details":"all green"}],"outside_requests":[{"port":"tracker","operation":"create-issue","payload":{},"reason":"log feature work"}]}
EOF
out=$(python3 "$ORCH" fulfill "$REPORT" 2>&1)
echo "$out" | python3 -c "
import json,sys
d=json.load(sys.stdin)
assert d.get('outside_requests_fulfilled'), d
assert d['outside_requests_fulfilled'][0]['fulfilled_by']=='orchestrator', d
" >/dev/null 2>&1 && ok "orchestrator fulfills outside_requests" || bad "orchestrator should fulfill outside_requests (got: $out)"

echo "== fulfill: invalid report is rejected =="
BAD_REPORT="$PLANS/test-bad-report.json"
echo '{"status":"done"}' > "$BAD_REPORT"
out=$(python3 "$ORCH" fulfill "$BAD_REPORT" 2>&1)
echo "$out" | python3 -c "import json,sys;d=json.load(sys.stdin);assert d.get('error'), d" >/dev/null 2>&1 && ok "fulfill rejects invalid report" || bad "fulfill should reject invalid report (got: $out)"

echo
echo "passed: $PASS  failed: $FAIL"
[[ $FAIL -eq 0 ]]
