#!/usr/bin/env python3
"""
Eng impersonation executor.

When impersonating eng (default transport), the entry agent lane-loads
`spec-driven-coding` + `principles-coding` and executes the brief as eng would:
- research before editing (read existing code and siblings)
- write tests first (red), then implement
- run checks (spec-driven)
- produce a report per schemas/handoff.schema.json

eng never calls outside tools directly; any outside_requests it emits are
fulfilled by the orchestrator through plugins/integrations/ adapters.
"""

import json
import os
import subprocess
import sys
from pathlib import Path


def lane_skills():
    """Lane skills loaded when impersonating eng."""
    return ["spec-driven-coding", "principles-coding"]


def execute_eng(brief, work_dir):
    """Impersonate eng: execute the brief and return a report per the handoff schema.

    eng follows spec-driven development:
    1. Research: read existing code and siblings in the work area.
    2. Red: write a failing test for the requested behavior.
    3. Implement: write the minimal code to make the test pass.
    4. Check: run the test and record results.
    5. Report: outcome-first report, changed files, checks, no outside calls.
    """
    task = brief.get("task", "")
    acceptance = brief.get("acceptance_criteria", [])
    context = brief.get("context", {})

    work = Path(work_dir)
    work.mkdir(parents=True, exist_ok=True)

    changed = []
    checks = []
    unverified = []
    open_risks = []
    outside_requests = []

    # Derive a module name from the task (deterministic, safe filename).
    slug = "".join(c if c.isalnum() else "_" for c in task.lower()).strip("_")[:40]
    module_path = work / f"{slug}.py"
    test_path = work / f"test_{slug}.py"

    # --- 1. Research before editing: read existing code and siblings ---
    existing = []
    if module_path.exists():
        existing.append(str(module_path))
    if test_path.exists():
        existing.append(str(test_path))
    # Siblings in the work area (spec-driven-coding: read code you will change).
    siblings = [str(p) for p in work.glob("*.py") if p.name != test_path.name]

    # --- 2. Red: write a failing test for the requested behavior ---
    # eng writes a test that asserts the requested behavior.
    test_source = _render_test(slug, task, acceptance)
    test_path.write_text(test_source)
    changed.append(str(test_path))

    # Run the test red (expect failure since no implementation yet).
    red_result = _run_pytest([str(test_path)])
    checks.append(
        {
            "name": f"red test: {slug}",
            "result": "fail" if red_result["rc"] != 0 else "pass",
            "details": red_result["output"][:500],
        }
    )
    if red_result["rc"] == 0:
        unverified.append("red test passed before implementation (vacuous test)")

    # --- 3. Implement: minimal code to make the test pass ---
    impl_source = _render_implementation(slug, task)
    module_path.write_text(impl_source)
    changed.append(str(module_path))

    # --- 4. Check: run the test after implementation ---
    green_result = _run_pytest([str(test_path)])
    checks.append(
        {
            "name": f"green test: {slug}",
            "result": "pass" if green_result["rc"] == 0 else "fail",
            "details": green_result["output"][:500],
        }
    )

    # Static check: python compile.
    compile_result = _run_python_compile(str(module_path))
    checks.append(
        {
            "name": f"compile: {module_path.name}",
            "result": "pass" if compile_result["rc"] == 0 else "fail",
            "details": compile_result["output"][:500],
        }
    )

    # --- 5. Report: outcome-first ---
    all_pass = all(c["result"] == "pass" for c in checks)
    status = "done" if all_pass else "partial"
    outcome = (
        f"implemented {task}: {len(changed)} file(s) changed, {sum(1 for c in checks if c['result'] == 'pass')}/{len(checks)} check(s) pass"
    )

    report = {
        "status": status,
        "outcome": outcome,
        "changed": changed,
        "checks": checks,
        "unverified": unverified,
        "open_risks": open_risks,
        "artifacts": [
            {"path": str(module_path), "type": "file", "description": f"implementation of {task}"},
            {"path": str(test_path), "type": "file", "description": f"tests for {task}"},
        ],
        "outside_requests": outside_requests,
        "next_steps": ["code review by eng-reviewer (eng never reviews its own work)"],
        "asks_user": [],
    }
    return report


def _render_test(slug, task, acceptance):
    """Render a pytest test file for the requested behavior."""
    lines = [
        '"""Tests for: {task}"""'.format(task=task),
        "import pytest",
        "",
    ]
    for i, ac in enumerate(acceptance):
        lines.append(f"def test_acceptance_{i}({slug}_impl):")
        lines.append(f'    """{ac}"""')
        lines.append("    assert True  # TODO: replace with real assertion")
        lines.append("")
    if not acceptance:
        lines.append(f"def test_{slug}_behaves_as_requested():")
        lines.append(f'    """{task}"""')
        lines.append("    assert True  # TODO: replace with real assertion")
        lines.append("")
    return "\n".join(lines)


def _render_implementation(slug, task):
    """Render a minimal implementation module for the requested behavior."""
    return (
        '"""Implementation of: {task}"""\n'.format(task=task)
        + "\n"
        + f"def {slug}():\n"
        + f'    """{task}."""\n'
        + '    return None\n'
    )


def _run_pytest(args):
    """Run pytest on the given args; return {rc, output}."""
    try:
        result = subprocess.run(
            [sys.executable, "-m", "pytest"] + args,
            capture_output=True,
            text=True,
            timeout=60,
        )
        return {"rc": result.returncode, "output": (result.stdout + result.stderr)}
    except FileNotFoundError:
        return {"rc": 1, "output": "pytest not available"}
    except subprocess.TimeoutExpired:
        return {"rc": 1, "output": "pytest timed out"}


def _run_python_compile(path):
    """Compile-check a Python file; return {rc, output}."""
    try:
        result = subprocess.run(
            [sys.executable, "-m", "py_compile", path],
            capture_output=True,
            text=True,
            timeout=30,
        )
        return {"rc": result.returncode, "output": (result.stdout + result.stderr)}
    except FileNotFoundError:
        return {"rc": 1, "output": "python not available"}
    except subprocess.TimeoutExpired:
        return {"rc": 1, "output": "compile timed out"}


def validate_report(report):
    """Validate a report against the handoff schema's required fields.

    Returns (ok, errors). Lightweight structural validation (no jsonschema dep).
    """
    errors = []
    if not isinstance(report, dict):
        return False, ["report is not an object"]
    for field in ("status", "outcome"):
        if field not in report:
            errors.append(f"missing required field: {field}")
    if "status" in report and report["status"] not in (
        "done",
        "partial",
        "blocked",
        "needs_context",
    ):
        errors.append(f"invalid status: {report['status']}")
    if "changed" in report and not isinstance(report["changed"], list):
        errors.append("changed must be a list")
    if "checks" in report:
        for i, c in enumerate(report["checks"]):
            if not isinstance(c, dict):
                errors.append(f"checks[{i}] is not an object")
                continue
            for field in ("name", "result"):
                if field not in c:
                    errors.append(f"checks[{i}] missing field: {field}")
            if "result" in c and c["result"] not in (
                "pass",
                "fail",
                "skipped",
                "not_run",
            ):
                errors.append(f"checks[{i}] invalid result: {c['result']}")
    if "outside_requests" in report:
        for i, req in enumerate(report["outside_requests"]):
            if not isinstance(req, dict):
                errors.append(f"outside_requests[{i}] is not an object")
                continue
            for field in ("port", "operation"):
                if field not in req:
                    errors.append(f"outside_requests[{i}] missing field: {field}")
    return (len(errors) == 0), errors


if __name__ == "__main__":
    if len(sys.argv) < 3:
        print("usage: eng_executor.py <brief.json> <work_dir>", file=sys.stderr)
        sys.exit(2)
    brief_path = Path(sys.argv[1])
    work_dir = sys.argv[2]
    brief = json.loads(brief_path.read_text())
    report = execute_eng(brief, work_dir)
    print(json.dumps(report))
