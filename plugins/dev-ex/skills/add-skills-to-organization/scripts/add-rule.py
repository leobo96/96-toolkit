#!/usr/bin/env python3
"""Add one rule bullet to a plugin skill and mirror it into a repo's .agent-catalog/skills copy.

  add-rule.py <skill> <section> "<rule text>" [--file references/x.md] [--plannix DIR]
              [--plannix-only | --plugin-only] [--dry-run]

The plugin skill is the source. The repo copy (<DIR>/.agent-catalog/skills/<skill>) gets the same bullet
under the same heading. Edits files only: never stages, commits or pushes. Re-running is a no-op.
Plannix-only rules go to the repo's `working-with-<repo>` skill with --plannix-only.
"""
import argparse
import glob
import os
import re
import subprocess
import sys



def skill_dir(skills_root, name):
    """A skill folder sits directly under skills/ or in a work-type or phase folder."""
    flat = os.path.join(skills_root, name)
    if os.path.isdir(flat):
        return flat
    for nested in sorted(glob.glob(os.path.join(skills_root, "*", name)) + glob.glob(os.path.join(skills_root, "*", "*", name))):
        if os.path.isdir(nested):
            return nested
    return flat


def fail(message):
    print(f"ERROR: {message}", file=sys.stderr)
    sys.exit(1)


def headings(lines):
    return [(index, line.strip()) for index, line in enumerate(lines) if re.match(r"^#{2,3} ", line)]


def insert_bullet(path, section, bullet):
    """Return (new_text, status) with the bullet appended to the end of `section`."""
    with open(path) as handle:
        text = handle.read()
    if bullet in text.splitlines():
        return text, "present"
    lines = text.splitlines()
    marks = headings(lines)
    wanted = section.lstrip("# ").strip().lower()
    start = next((i for i, (_, title) in enumerate(marks) if title.lstrip("# ").strip().lower() == wanted), None)
    if start is None:
        available = ", ".join(title.lstrip("# ") for _, title in marks)
        fail(f"section '{section}' not found in {path}. Sections: {available}")
    begin = marks[start][0]
    end = marks[start + 1][0] if start + 1 < len(marks) else len(lines)
    last = max((i for i in range(begin + 1, end) if lines[i].strip()), default=begin)
    if not lines[last].startswith(("- ", "* ", "  ", "\t")) and last != begin:
        fail(f"section '{section}' in {path} does not end in a bullet list; pick another section")
    lines.insert(last + 1, bullet)
    return "\n".join(lines) + "\n", "added"


def plugin_skill(explicit, name):
    """Locate <name> in a plugin source: explicit/env plugin dir first, then
    this script's own checkout (plugins/*/skills/<name>) or installed plugin.
    Skill names carry no brand prefix, so existence is the plugin marker.
    Returns (plugin_root, skill_dir) or (None, None)."""
    candidates = [explicit, os.environ.get("LEO_PLUGIN_DIR"), os.environ.get("CLAUDE_PLUGIN_ROOT")]
    for candidate in filter(None, candidates):
        if os.path.isfile(os.path.join(candidate, ".claude-plugin", "plugin.json")):
            found = skill_dir(os.path.join(candidate, "skills"), name)
            if os.path.isdir(found) and not os.path.islink(found):
                return candidate, found
    here = os.path.dirname(os.path.abspath(__file__))
    if ".agent-catalog" in here.split(os.sep):
        # A vendored copy inside a target repo: the mirror is not the plugin
        # source, so only an explicit/env plugin dir counts (handled above).
        return None, None
    ancestor = here
    while True:
        for found in sorted(glob.glob(os.path.join(ancestor, "plugins", "*", "skills", name))):
            if os.path.isdir(found) and not os.path.islink(found):
                return os.path.dirname(os.path.dirname(found)), found
        if os.path.isfile(os.path.join(ancestor, ".claude-plugin", "plugin.json")):
            found = skill_dir(os.path.join(ancestor, "skills"), name)
            if os.path.isdir(found) and not os.path.islink(found):
                return ancestor, found
        parent = os.path.dirname(ancestor)
        if parent == ancestor:
            return None, None
        ancestor = parent


def repo_root(explicit):
    candidates = [explicit, os.environ.get("CLAUDE_PROJECT_DIR"), os.getcwd()]
    for candidate in filter(None, candidates):
        top = subprocess.run(["git", "-C", candidate, "rev-parse", "--show-toplevel"], capture_output=True, text=True)
        root = top.stdout.strip() if top.returncode == 0 else candidate
        if os.path.isdir(os.path.join(root, ".agent-catalog")):
            return root
    fail("no repo with an .agent-catalog folder found; pass --repo <dir>")


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("skill")
    parser.add_argument("section")
    parser.add_argument("text")
    parser.add_argument("--file", default="SKILL.md")
    parser.add_argument("--repo", "--plannix", dest="repo")
    parser.add_argument("--plugin")
    parser.add_argument("--repo-only", "--plannix-only", dest="repo_only", action="store_true")
    parser.add_argument("--plugin-only", action="store_true")
    parser.add_argument("--dry-run", action="store_true")
    args = parser.parse_args()

    text = args.text.strip()
    if "\n" in text or not text:
        fail("rule text must be one non-empty line")
    if args.repo_only and args.plugin_only:
        fail("--repo-only and --plugin-only are exclusive")
    bullet = text if text.startswith("- ") else f"- {text}"
    plugin, plugin_dir = plugin_skill(args.plugin, args.skill)
    mirror = own = None
    if not args.plugin_only:
        repo = repo_root(args.repo)
        mirror = skill_dir(os.path.join(repo, ".agent-catalog", "plugins", "core-plugin", "skills"), args.skill)
        own = os.path.join(repo, ".agent-catalog", "skills", args.skill)
    # A plugin skill lives in a plugin source or in the repo's vendored mirror;
    # a repo-only skill lives only under .agent-catalog/skills.
    branded = plugin_dir is not None or (mirror is not None and os.path.isdir(mirror))
    if args.plugin_only and not branded:
        fail(f"{args.skill} is not a plugin skill (not found in any plugin); it is repo-only")

    targets = []
    if branded and not args.repo_only:
        if plugin is None:
            fail("plugin source not found: pass --plugin <dir> or set LEO_PLUGIN_DIR, or use --repo-only")
        targets.append(("plugin", os.path.join(plugin_dir, args.file)))
    if not args.plugin_only:
        targets.append(("repo", os.path.join(mirror if os.path.isdir(mirror) else own, args.file)))

    plans = []
    for label, path in targets:
        if not os.path.isfile(path):
            fail(f"{label}: {path} does not exist")
        new_text, status = insert_bullet(path, args.section, bullet)
        plans.append((label, path, new_text, status))

    for label, path, new_text, status in plans:
        if status == "added" and not args.dry_run:
            with open(path, "w") as handle:
                handle.write(new_text)
        verb = {"added": "WOULD ADD" if args.dry_run else "ADDED", "present": "SKIP (already present)"}[status]
        print(f"{verb} [{label}] {path} :: {args.section}")
    if not args.dry_run:
        print("Edited only; nothing staged or committed.")


if __name__ == "__main__":
    main()
