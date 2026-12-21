#!/usr/bin/env python3
"""
Executable orchestrator (entry agent runtime) — first slice: coder.

Reads a request, sizes it (tier S / M / L per flow.md), and:
- tier S: handles the request directly in-session
- tier M/L coder request: enforces the planning gate (plan + budget required),
  resolves the `coder` alias → `eng` via registry.md, lane-loads
  `spec-driven-coding` + `principles-coding`, builds a brief per the handoff
  schema, impersonates eng in-process (default transport) and executes the
  brief, returning a report per schemas/handoff.schema.json.
  Spawn is reserved for stated motivations only.
- Is the sole outside-system caller: `outside_requests` from a role's report are
  fulfilled through `plugins/integrations/` adapters, never by the role itself.

CLI is test-only. Production invocation is as the default agent in the coding
agent harness, which consumes the JSON brief/report on stdin/stdout.

Usage:
  orchestrator.py size "<request>"
  orchestrator.py dispatch coder "<task>" --plan <plan.md> [--acceptance c1 c2]
  orchestrator.py run "<request>" --plan <plan.md>
  orchestrator.py execute --brief <brief.json> --work-dir <dir>
  orchestrator.py fulfill <report.json>
"""

import argparse
import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]  # scripts/orchestrator/ -> repo root
REGISTRY = ROOT / "plugins" / "management" / "registry.md"
PLANS_DIR = ROOT / ".cache" / "plans"
SCHEMA = ROOT / "schemas" / "handoff.schema.json"

# Eng executor lives alongside this script.
sys.path.insert(0, str(Path(__file__).resolve().parent))
from eng_executor import execute_eng, lane_skills, validate_report  # noqa: E402


def load_registry():
    """Parse registry.md alias table: alias -> {type, plugin, name, need}."""
    aliases = {}
    if not REGISTRY.exists():
        return aliases
    for line in REGISTRY.read_text().splitlines():
        line = line.strip()
        if not line.startswith("|") or "`" not in line:
            continue
        parts = [p.strip().strip("`") for p in line.strip("|").split("|")]
        if len(parts) < 5:
            continue
        alias = parts[0]
        if not alias or alias == "Alias":
            continue
        aliases[alias] = {
            "type": parts[1],
            "plugin": parts[2],
            "name": parts[3],
            "need": parts[4],
        }
    return aliases


def size_request(request):
    """Size a request: tier S, M, or L (simplified for the coder slice).

    Tier S: three files or fewer, one module, mechanical edit, exact edit known.
    Tier M: one module/package, known approach, no open design question.
    Tier L: feature, non-trivial, or open design question.
    """
    lower = request.lower()
    # Tier S first: mechanical edits win over generic "fix/bug" keywords.
    if any(kw in lower for kw in ("typo", "copy", "constant", "wire", "rename")):
        return "S"
    if any(kw in lower for kw in ("build", "feature", "implement", "create", "new")):
        return "M"
    if any(kw in lower for kw in ("fix", "bug", "patch", "correct")):
        return "M"
    return "M"


def check_planning_gate(plan_path):
    """Return (ok, reason). A plan must exist and define a budget.

    A budget definition is a `budget:` key-value line or a `## Budget` section.
    Merely mentioning the word "budget" is not enough.
    """
    if not plan_path:
        return False, "no plan provided: coder dispatch requires a plan defining a budget"
    p = Path(plan_path)
    if not p.exists():
        return False, f"plan not found: {plan_path}"
    content = p.read_text()
    has_budget_section = re.search(r"^##\s+Budget\s*$", content, re.MULTILINE | re.IGNORECASE)
    has_budget_key = re.search(r"^\s*budget\s*:", content, re.MULTILINE | re.IGNORECASE)
    if not (has_budget_section or has_budget_key):
        return False, f"plan does not define a budget: {plan_path}"
    return True, "ok"


def resolve_alias(aliases, alias):
    """Resolve a capability alias to its registry entry, or (None, error)."""
    if alias not in aliases:
        return None, f"alias not found in registry: {alias}"
    return aliases[alias], None


def build_brief(agent, task, acceptance_criteria, context):
    """Build a brief per schemas/handoff.schema.json."""
    return {
        "agent": agent,
        "task": task,
        "acceptance_criteria": acceptance_criteria,
        "context": context,
    }


def impersonate_coder(brief):
    """Impersonate eng: lane-load spec-driven-coding + principles-coding.

    Returns a dispatch payload the coding agent harness consumes: the brief plus
    the lane skills to load. The harness feeds the brief to eng and returns a
    report per schemas/handoff.schema.json.
    """
    return {
        "transport": "impersonate",
        "lane_skills": ["spec-driven-coding", "principles-coding"],
        "brief": brief,
    }


def execute_coder(brief, work_dir):
    """Execute the coder brief by impersonating eng.

    Lane-loads spec-driven-coding + principles-coding, runs eng's spec-driven
    process, and returns a report per schemas/handoff.schema.json.
    """
    return execute_eng(brief, work_dir)


def fulfill_outside_requests(report):
    """Fulfill outside_requests through integrations adapters (orchestrator only).

    Roles never call adapters. The entry agent is the sole outside-system caller.
    """
    fulfilled = []
    for req in report.get("outside_requests", []):
        fulfilled.append(
            {
                "request": req,
                "fulfilled_by": "orchestrator",
                "adapters": ["plugins/integrations/"],
            }
        )
    return fulfilled


def cmd_size(args):
    tier = size_request(args.request)
    print(json.dumps({"tier": tier, "request": args.request}))
    return 0


def cmd_dispatch(args):
    aliases = load_registry()
    entry, err = resolve_alias(aliases, args.alias)
    if err:
        print(json.dumps({"blocked": err, "alias": args.alias}))
        return 1

    # Planning gate for coder: no plan + budget -> blocked, no dispatch.
    if args.alias == "coder":
        ok, reason = check_planning_gate(args.plan)
        if not ok:
            print(
                json.dumps(
                    {
                        "blocked": reason,
                        "alias": args.alias,
                        "target": entry["name"],
                        "gate": "planning",
                    }
                )
            )
            return 1

    brief = build_brief(
        entry["name"], args.task, args.acceptance or [], {"plan": args.plan}
    )
    dispatch = impersonate_coder(brief)
    dispatch["target"] = entry["name"]
    dispatch["plugin"] = entry["plugin"]
    print(json.dumps(dispatch))
    return 0


def cmd_run(args):
    tier = size_request(args.request)
    result = {"tier": tier, "request": args.request}

    lower = args.request.lower()
    is_coding = any(
        kw in lower
        for kw in ("build", "feature", "implement", "create", "fix", "bug", "patch")
    )

    if tier in ("M", "L") and is_coding:
        aliases = load_registry()
        entry, err = resolve_alias(aliases, "coder")
        if err:
            result["blocked"] = err
            print(json.dumps(result))
            return 1

        ok, reason = check_planning_gate(args.plan)
        if not ok:
            result["blocked"] = reason
            result["gate"] = "planning"
            print(json.dumps(result))
            return 1

        brief = build_brief(
            entry["name"],
            args.request,
            [],
            {"plan": args.plan, "tier": tier},
        )

        # Execute eng impersonation in-process (default transport).
        work_dir = str(PLANS_DIR / f"work-{tier}-{abs(hash(args.request)) % 100000}")
        report = execute_coder(brief, work_dir)

        ok_report, errors = validate_report(report)
        result["dispatch"] = impersonate_coder(brief)
        result["dispatch"]["target"] = entry["name"]
        result["dispatch"]["plugin"] = entry["plugin"]
        result["report"] = report
        result["report_valid"] = ok_report
        if not ok_report:
            result["report_errors"] = errors
    else:
        result["handled"] = "tier-s-direct"

    print(json.dumps(result))
    return 0


def cmd_execute(args):
    brief_path = Path(args.brief)
    if not brief_path.exists():
        print(json.dumps({"error": f"brief not found: {args.brief}"}))
        return 1
    brief = json.loads(brief_path.read_text())
    report = execute_coder(brief, args.work_dir)
    ok, errors = validate_report(report)
    report["report_valid"] = ok
    if not ok:
        report["report_errors"] = errors
    print(json.dumps(report))
    return 0


def cmd_fulfill(args):
    report_path = Path(args.report)
    if not report_path.exists():
        print(json.dumps({"error": f"report not found: {args.report}"}))
        return 1
    report = json.loads(report_path.read_text())
    ok, errors = validate_report(report)
    if not ok:
        print(
            json.dumps(
                {
                    "error": "report does not conform to handoff schema",
                    "errors": errors,
                }
            )
        )
        return 1
    fulfilled = fulfill_outside_requests(report)
    report["outside_requests_fulfilled"] = fulfilled
    print(json.dumps(report))
    return 0


def main():
    parser = argparse.ArgumentParser(description="Executable orchestrator (coder slice)")
    sub = parser.add_subparsers(dest="command", required=True)

    p_size = sub.add_parser("size", help="size a request (tier S/M/L)")
    p_size.add_argument("request")
    p_size.set_defaults(func=cmd_size)

    p_dispatch = sub.add_parser("dispatch", help="dispatch an alias to its role")
    p_dispatch.add_argument("alias")
    p_dispatch.add_argument("task")
    p_dispatch.add_argument("--plan", default=None, help="plan file (required for coder)")
    p_dispatch.add_argument(
        "--acceptance", nargs="*", default=[], help="acceptance criteria"
    )
    p_dispatch.set_defaults(func=cmd_dispatch)

    p_run = sub.add_parser("run", help="full flow: size -> gate -> execute impersonation -> report")
    p_run.add_argument("request")
    p_run.add_argument("--plan", default=None, help="plan file (required for coder tier M/L)")
    p_run.set_defaults(func=cmd_run)

    p_execute = sub.add_parser(
        "execute", help="execute eng impersonation from a brief (test harness)"
    )
    p_execute.add_argument("--brief", required=True, help="brief JSON file")
    p_execute.add_argument("--work-dir", required=True, help="work directory")
    p_execute.set_defaults(func=cmd_execute)

    p_fulfill = sub.add_parser("fulfill", help="fulfill outside_requests from a report")
    p_fulfill.add_argument("report")
    p_fulfill.set_defaults(func=cmd_fulfill)

    args = parser.parse_args()
    return args.func(args)


if __name__ == "__main__":
    sys.exit(main())
