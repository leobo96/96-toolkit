#!/usr/bin/env python3
"""Repo-wide breakages that shipped unnoticed once. Prints one problem per line.
Usage: repo-integrity.py <repo-root>"""
import glob, json, os, re, subprocess, sys

root = sys.argv[1]
os.chdir(root)
EXTERNAL = {"test-driven-development"}  # skills of companion plugins outside this repo


def names(pattern, part):
    return {os.path.splitext(p.split("/")[part])[0] for p in glob.glob(pattern)}


aliases = set(re.findall(r"^\| `([^`]+)` \|", open("plugins/management/registry.md").read(), re.M))
known = (
    names("plugins/*/skills/*/SKILL.md", -2)
    | names("plugins/*/commands/*/SKILL.md", -2)
    | names("plugins/*/agents/*.md", -1)
    | names("plugins/*/workflows/*.yml", -1)
    | aliases
    | EXTERNAL
)

# merge conflict markers in any tracked file
for line in subprocess.run(["git", "grep", "-nE", "^(<{7}|>{7}) "], capture_output=True, text=True).stdout.splitlines():
    print("conflict marker: " + line.rsplit(":", 1)[0])

# a skill reference must resolve to a skill, command, agent, workflow or alias
for path in glob.glob("plugins/**/*.md", recursive=True) + glob.glob("plugins/**/*.yml", recursive=True):
    own = os.path.basename(path)[:-4] if path.endswith(".yml") else None
    for i, line in enumerate(open(path, errors="ignore"), 1):
        refs = []
        match = re.match(r"\s*(?:- )?skill:\s*([\w:-]+)\s*$", line)
        if match:
            refs.append(match[1].split(":")[-1])
        refs += re.findall(r"skill `([a-z0-9-]+)`", line) + re.findall(r"`(use-case-[a-z0-9-]+)`", line)
        for ref in set(refs):
            if ref not in known:
                print(f"dead reference: {path}:{i} -> {ref}")
            elif ref == own and match:
                print(f"workflow step calls itself: {path}:{i}")

# Claude Code reports an identity rename as a cycle
for old, new in json.load(open(".claude-plugin/marketplace.json")).get("renames", {}).items():
    if old == new:
        print(f"identity rename: {old}")

# workflows must parse; PyYAML is optional locally and installed in CI
try:
    import yaml
except ImportError:
    if os.environ.get("CI"):
        print("PyYAML missing in CI")
else:
    for path in glob.glob("plugins/*/workflows/*.yml"):
        try:
            yaml.safe_load(open(path))
        except yaml.YAMLError as error:
            print(f"invalid YAML: {path}: {str(error).splitlines()[0]}")
    # frontmatter that does not parse can make Claude Code ignore `user-invocable: false`
    for path in glob.glob("plugins/*/skills/*/SKILL.md") + glob.glob("plugins/*/commands/*/SKILL.md"):
        front = re.match(r"---\n(.*?\n)---", open(path).read(), re.S)
        try:
            yaml.safe_load(front[1] if front else "")
        except yaml.YAMLError:
            print(f"invalid frontmatter YAML: {path}")
