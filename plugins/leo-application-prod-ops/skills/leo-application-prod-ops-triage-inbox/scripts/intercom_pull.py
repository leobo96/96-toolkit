#!/usr/bin/env python3
"""Full, paginated Intercom ticket pull for leo-application-prod-ops-triage-inbox, split into the triage sections.

Usage:
  intercom_pull.py --out DIR [--from-file all.json] [--workspace ID]

Writes DIR/all.json (the raw pull, skipped with --from-file), DIR/sections.json and prints a summary.
Never writes to Intercom. Needs the `intercom` CLI on PATH unless --from-file is given.

Rules (see references/triage-inbox-execution.md, "Pulls"):
  - the pull is complete: tickets read must equal the search's total_count, else exit 2;
  - closed tickets are dropped: state Resolved / Won't fix / category resolved, or open == false;
  - Waiting on customer is dropped;
  - tickets whose attribute `Type` starts with "Flanks new" (the data has "Flanks new istitutions") are dropped and counted;
  - only ticket types `Dev ticket` and `Feature request` are kept; other types are only counted;
  - sections: provider_pending (state Provider Pending), feature_requests (the ticket attribute `Type`
    starts with "Feature request", as in "Feature requests", or the ticket type is `Feature request`),
    main (every other kept ticket). A `Dev ticket` that asks for something new is moved to the
    feature-request section by the run's reading of it, not by this script.
"""
import argparse, json, re, subprocess, sys, collections, os

KEEP_TYPES = ("Dev ticket", "Feature request")
DROP_STATES = {"Resolved", "Waiting on customer", "Won't fix"}
QUERY = {"query": {"operator": "AND", "value": [{"field": "created_at", "operator": ">", "value": "1700000000"}]},
         "pagination": {"per_page": 150}}


def run(cmd, stdin=None, out=None):
    r = subprocess.run(cmd, input=stdin, capture_output=True, text=True)
    if r.returncode != 0:
        sys.exit(f"command failed: {' '.join(cmd)}\n{r.stderr[:400]}")
    return r.stdout


def pull(out_dir):
    q = json.dumps(QUERY)
    first = json.loads(run(["intercom", "tickets", "search", "--input", "-", "--json"], stdin=q))
    total = first.get("total_count")
    path = os.path.join(out_dir, "all.json")
    with open(path, "w") as f:
        subprocess.run(["intercom", "tickets", "search", "--input", "-", "--paginate", "--json"],
                       input=q, stdout=f, text=True, check=True)
    return path, total


def clean(b):
    return re.sub(r"\s+", " ", re.sub("<[^>]+>", " ", b or "")).strip()


def is_flanks_new_institution(t):
    attr = ((t.get("ticket_attributes") or {}).get("Type") or "").strip().lower()
    return attr.startswith("flanks new")


def is_feature_request(t, ty):
    attr = ((t.get("ticket_attributes") or {}).get("Type") or "").strip().lower()
    return ty == "Feature request" or attr.startswith("feature request")


def digest(t, workspace):
    a = t.get("ticket_attributes") or {}
    keys = set()
    for p in (t.get("ticket_parts") or {}).get("ticket_parts", []):
        keys |= set(re.findall(r"\b(?:DEV|PLA|MAR2)-\d+", clean(p.get("body"))))
    return {
        "id": t["id"],
        "url": f"https://app.intercom.com/a/apps/{workspace}/conversations/{t['id']}",
        "state": (t.get("ticket_state") or {}).get("internal_label"),
        "type": (t.get("ticket_type") or {}).get("name"),
        "attr_type": a.get("Type"),
        "title": a.get("_default_title_"),
        "desc": clean(a.get("_default_description_"))[:600],
        "linked_keys": sorted(keys),
        "updated_at": t.get("updated_at"),
    }


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--out", required=True)
    ap.add_argument("--from-file")
    ap.add_argument("--workspace", default="rhj108kl")
    args = ap.parse_args()
    os.makedirs(args.out, exist_ok=True)
    total = None
    if args.from_file:
        path = args.from_file
    else:
        path, total = pull(args.out)
    tickets = json.load(open(path))
    if isinstance(tickets, dict):
        total = tickets.get("total_count", total)
        tickets = tickets["tickets"]
    if total is not None and len(tickets) != total:
        sys.exit(f"INCOMPLETE pull: read {len(tickets)} tickets, total_count {total}")
    states = collections.Counter((t["ticket_state"] or {}).get("internal_label") for t in tickets)
    sections = {"provider_pending": [], "feature_requests": [], "main": []}
    left_out = collections.Counter()
    closed_conv = collections.Counter()
    for t in tickets:
        st = (t["ticket_state"] or {}).get("internal_label")
        ty = (t.get("ticket_type") or {}).get("name")
        if st in DROP_STATES or (t["ticket_state"] or {}).get("category") == "resolved":
            continue
        if t.get("open") is False:
            closed_conv[st] += 1
            continue
        if is_flanks_new_institution(t):
            left_out["Type=Flanks new institutions"] += 1
            continue
        if ty not in KEEP_TYPES:
            left_out[ty] += 1
            continue
        d = digest(t, args.workspace)
        if st == "Provider Pending":
            sections["provider_pending"].append(d)
        elif is_feature_request(t, ty):
            sections["feature_requests"].append(d)
        else:
            sections["main"].append(d)
    summary = {"read": len(tickets), "total_count": total, "by_state": dict(states),
               "closed_conversations_left_out_by_state": dict(closed_conv),
               "other_types_left_out": dict(left_out),
               "sections": {k: len(v) for k, v in sections.items()}}
    json.dump({"summary": summary, **sections}, open(os.path.join(args.out, "sections.json"), "w"),
              ensure_ascii=False, indent=1)
    print(json.dumps(summary, ensure_ascii=False, indent=1))


if __name__ == "__main__":
    main()
