#!/usr/bin/env python3
"""Deterministic installer for the core-plugin plugin's prerequisites.

  install.py install <id> [--dry-run]     copy a template into the repo (never overwrites)

Run from (or with CLAUDE_PROJECT_DIR set to) the target repo. Paths honour .claude/prereqs.json.
"""
import json
import os
import re
import shutil
import sys

# Prerequisites were consolidated into scripts/setup/prereqs/. Resolve relative to
# this plugin's repo root (walk up from this script to find .git).
def _repo_root():
    path = os.path.abspath(__file__)
    for _ in range(10):
        if os.path.exists(os.path.join(path, ".git")):
            return path
        nxt = os.path.dirname(path)
        if nxt == path:
            break
        path = nxt
    return os.getcwd()

PLUGIN = os.path.join(_repo_root(), "plugins", "guard")
ROOT = os.environ.get("CLAUDE_PROJECT_DIR") or os.getcwd()
PREREQS_DIR = os.path.join(_repo_root(), "scripts", "setup", "prereqs")

def load_json(path, default):
    try:
        with open(path) as handle:
            return json.load(handle)
    except (OSError, ValueError):
        return default

def copy_missing(source, dest, dry_run):
    if os.path.exists(dest):
        print(f"SKIP (exists) {os.path.relpath(dest, ROOT)}")
        return False
    print(f"{'WOULD CREATE' if dry_run else 'CREATE'} {os.path.relpath(dest, ROOT)}")
    if not dry_run:
        os.makedirs(os.path.dirname(dest), exist_ok=True)
        shutil.copyfile(source, dest)
    return True

def warn_imports(dest):
    if not dest.endswith((".ts", ".tsx")):
        return
    with open(dest) as handle:
        for number, line in enumerate(handle, 1):
            if re.search(r"from ['\"]\.\./", line) or "TODO(ask)" in line:
                print(f"NEEDS_EDIT {os.path.relpath(dest, ROOT)}:{number}: {line.strip()[:100]}")

def install(prereq_id, dry_run):
    manifest = load_json(os.path.join(PREREQS_DIR, "manifest.json"), {"prereqs": []})
    entry = next((item for item in manifest["prereqs"] if item["id"] == prereq_id), None)
    if entry is None:
        sys.exit(f"unknown prerequisite: {prereq_id}")
    for required in entry.get("requires", []):
        install(required, dry_run)
    path = load_json(os.path.join(ROOT, ".claude", "prereqs.json"), {}).get(prereq_id, {}).get("path", entry["path"])
    if "<" in path or "+" in path:
        sys.exit(f"{prereq_id}: path '{path}' has a placeholder; set a real path in .claude/prereqs.json first")
    dest_dir = path.rstrip("/") if not os.path.splitext(path)[1] else os.path.dirname(path)
    source_dir = os.path.join(PREREQS_DIR, entry["template"])
    created = 0
    for base, _, names in os.walk(source_dir):
        for name in sorted(names):
            if name.endswith(".snippet.jsonc"):
                continue
            relative = os.path.relpath(os.path.join(base, name), source_dir)
            dest = os.path.join(ROOT, dest_dir, relative)
            if copy_missing(os.path.join(base, name), dest, dry_run) and not dry_run:
                created += 1
                warn_imports(dest)
    print(f"{prereq_id}: {created} file(s) created. Run the Verify command in the owning skill's references/{prereq_id}.md.")

def main(argv):
    dry_run = "--dry-run" in argv
    arguments = [item for item in argv if item != "--dry-run"]
    if arguments[:1] == ["install"] and len(arguments) == 2:
        return install(arguments[1], dry_run)
    sys.exit(__doc__)

if __name__ == "__main__":
    main(sys.argv[1:])
