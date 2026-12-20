#!/usr/bin/env python3
"""Print the working days (Mon-Fri) of the active cycle, each marked past, today or future.

Read-only. Uses the `linear` CLI for the cycle dates (`linear cycle list --team KEY --json`).
Cycle boundaries are converted to local time (default Europe/Rome), so a cycle that starts
Sunday 23:00 UTC begins on Monday.

Usage:
    week_days.py [--team DEV] [--tz Europe/Rome] [--today YYYY-MM-DD]

Output (JSON): {"cycle": N, "starts": date, "ends": date, "today": date, "mid_week": bool,
                "days": [{"label": "Mon 14", "date": "2026-12-14", "status": "past|today|future"}]}
`mid_week` is true when today is not the first day of the cycle: the plan then still starts on
Monday and describes past days as done / should have been done.
Exit codes: 0 ok, 2 `linear` missing or no active cycle.
"""
import argparse
import json
import shutil
import subprocess
import sys
from datetime import date, datetime, timedelta
from zoneinfo import ZoneInfo


def main():
    p = argparse.ArgumentParser()
    p.add_argument("--team", default="DEV")
    p.add_argument("--tz", default="Europe/Rome")
    p.add_argument("--today", help="override today (YYYY-MM-DD), for tests")
    o = p.parse_args()
    if shutil.which("linear") is None:
        print("The `linear` CLI is not installed.", file=sys.stderr)
        return 2
    out = subprocess.run(["linear", "cycle", "list", "--team", o.team, "--json"], capture_output=True, text=True)
    if out.returncode != 0:
        print(out.stderr.strip(), file=sys.stderr)
        return 2
    active = next((c for c in json.loads(out.stdout) if c.get("isActive")), None)
    if not active:
        print(f"{o.team}: no active cycle", file=sys.stderr)
        return 2
    tz = ZoneInfo(o.tz)

    def local(ts):
        return datetime.fromisoformat(ts.replace("Z", "+00:00")).astimezone(tz).date()

    start, end = local(active["startsAt"]), local(active["endsAt"])
    today = date.fromisoformat(o.today) if o.today else datetime.now(tz).date()
    days, d = [], start
    while d < end:
        if d.weekday() < 5:
            status = "past" if d < today else "today" if d == today else "future"
            days.append({"label": d.strftime("%a %-d"), "date": d.isoformat(), "status": status})
        d += timedelta(days=1)
    print(json.dumps({"cycle": active["number"], "starts": start.isoformat(), "ends": end.isoformat(),
                      "today": today.isoformat(), "mid_week": today > start, "days": days}, indent=2))
    return 0


if __name__ == "__main__":
    sys.exit(main())
