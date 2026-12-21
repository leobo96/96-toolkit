#!/usr/bin/env python3
"""List my Todo and In Progress issues in the current cycle, across every team.

Read-only. Uses the `linear` CLI (never the MCP). A cycle belongs to a team, so
one query covers one team: the script finds the teams that have cycles enabled
(`linear team list`), queries each with `--cycle active`, and merges the rows.

Usage:
    cycle_issues.py                      # markdown table, all teams with cycles
    cycle_issues.py --json               # JSON list, one object per issue
    cycle_issues.py --team DEV --team PLA
    cycle_issues.py --state started      # In Progress only (repeatable; default: unstarted + started)
    cycle_issues.py --assignee someone   # default: @me
    cycle_issues.py --cycle next         # default: active

Exit codes: 0 ok (a team without an active cycle is reported on stderr and skipped),
2 the `linear` CLI is missing or every team failed.
"""
import argparse
import json
import shutil
import subprocess
import sys

STATE_ORDER = {"started": 0, "unstarted": 1}
# Linear priority numbers: 1 urgent, 2 high, 3 medium, 4 low, 0 none (sorts last).
PRIORITY_ORDER = {1: 0, 2: 1, 3: 2, 4: 3, 0: 4}


def run(args):
    return subprocess.run(["linear", *args], capture_output=True, text=True)


def teams_with_cycles():
    """Team keys whose CYCLES column is Yes, parsed from `linear team list`."""
    result = run(["team", "list"])
    if result.returncode != 0:
        sys.exit(f"linear team list failed: {result.stderr.strip()}")
    keys = []
    for line in result.stdout.splitlines()[1:]:
        cols = line.split()
        if len(cols) >= 3 and "Yes" in cols:
            keys.append(cols[0])
    return keys


def team_issues(team, states, assignee, cycle):
    args = ["issue", "mine", "--team", team, "--cycle", cycle,
            "--assignee", assignee, "--limit", "all", "--json"]
    for state in states:
        args += ["--state", state]
    result = run(args)
    if result.returncode != 0:
        return None, result.stderr.strip() or result.stdout.strip()
    return json.loads(result.stdout or "[]"), None


def flatten(issue):
    return {
        "id": issue["identifier"],
        "team": issue["team"]["key"],
        "state": issue["state"]["name"],
        "state_type": issue["state"]["type"],
        "priority": issue.get("priority", 0),
        "priority_label": issue.get("priorityLabel", "No priority"),
        "title": issue["title"],
        "labels": [label["name"] for label in issue.get("labels", [])],
        "project": (issue.get("project") or {}).get("name"),
        "cycle": (issue.get("cycle") or {}).get("number"),
        "updated": issue.get("updatedAt", "")[:10],
        "url": issue["url"],
    }


def sort_key(row):
    return (
        STATE_ORDER.get(row["state_type"], 9),
        PRIORITY_ORDER.get(row["priority"], 9),
        row["updated"],
    )


def markdown(rows):
    if not rows:
        return "No issues."
    lines = ["| ID | State | Priority | Title | Project | Labels | Updated |",
             "| -- | -- | -- | -- | -- | -- | -- |"]
    for row in rows:
        lines.append(
            f"| [{row['id']}]({row['url']}) | {row['state']} | {row['priority_label']} "
            f"| {row['title'].replace('|', '/')} | {row['project'] or ''} "
            f"| {', '.join(row['labels'])} | {row['updated']} |"
        )
    return "\n".join(lines)


def main():
    parser = argparse.ArgumentParser(description=__doc__.split("\n\n")[0])
    parser.add_argument("--team", action="append", help="team key; repeatable (default: every team with cycles)")
    parser.add_argument("--state", action="append", help="state type or name; repeatable (default: unstarted, started)")
    parser.add_argument("--assignee", default="@me")
    parser.add_argument("--cycle", default="active")
    parser.add_argument("--json", action="store_true", help="print JSON instead of a markdown table")
    options = parser.parse_args()

    if shutil.which("linear") is None:
        print("The `linear` CLI is not installed.", file=sys.stderr)
        return 2

    teams = options.team or teams_with_cycles()
    states = options.state or ["unstarted", "started"]
    rows, failed = [], 0
    for team in teams:
        issues, error = team_issues(team, states, options.assignee, options.cycle)
        if issues is None:
            failed += 1
            print(f"{team}: skipped ({error.splitlines()[0] if error else 'no output'})", file=sys.stderr)
            continue
        rows += [flatten(issue) for issue in issues]

    if failed == len(teams):
        return 2

    rows.sort(key=sort_key)
    if options.json:
        print(json.dumps(rows, indent=2, ensure_ascii=False))
    else:
        print(markdown(rows))
        print(f"\n{len(rows)} issues across {len(teams) - failed} teams ({', '.join(teams)}).", file=sys.stderr)
    return 0


if __name__ == "__main__":
    sys.exit(main())
