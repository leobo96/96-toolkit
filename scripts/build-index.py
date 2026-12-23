#!/usr/bin/env python3
"""Build or check index.json: the machine-readable projection of the registry.

Usage:
  build-index.py          rewrite index.json at the repo root
  build-index.py --check  exit 1 if index.json is stale or a target does not resolve

Sources (the index is a projection, never a second home):
  plugins/management/registry.md  alias table
  plugins/management/modules.md   module kinds
  plugins/*/skills/*/SKILL.md, plugins/*/commands/*/SKILL.md        skill frontmatter
  plugins/*/agents/*.md                                             agent frontmatter
Read it back with scripts/toolkit.py.
"""
import json, os, re, sys

REPO = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(REPO, "index.json")
REGISTRY = "plugins/management/registry.md"
MODULES = "plugins/management/modules.md"


def read(rel):
    with open(os.path.join(REPO, rel), encoding="utf-8") as f:
        return f.read()


def frontmatter(text):
    fields = {}
    if not text.startswith("---\n"):
        return fields
    for line in text.split("\n---\n", 1)[0].splitlines()[1:]:
        m = re.match(r"^(name|description):\s*(.*)$", line)
        if m:
            value = m.group(2).strip()
            if len(value) > 1 and value[0] == value[-1] == '"':
                value = value[1:-1].replace('\\"', '"').replace("\\\\", "\\")
            fields[m.group(1)] = value
    return fields


def collect():
    plugins = sorted(
        p for p in os.listdir(os.path.join(REPO, "plugins"))
        if os.path.isdir(os.path.join(REPO, "plugins", p))
    )
    skills, agents = [], []
    for plugin in plugins:
        for kind in ("skills", "commands"):
            base = os.path.join(REPO, "plugins", plugin, kind)
            if not os.path.isdir(base):
                continue
            for name in sorted(os.listdir(base)):
                # Symlinked entries are filesystem aliases of a command in the
                # same plugin; the real SKILL.md is already counted there.
                if os.path.islink(os.path.join(base, name)):
                    continue
                rel = f"plugins/{plugin}/{kind}/{name}/SKILL.md"
                if os.path.isfile(os.path.join(REPO, rel)):
                    fm = frontmatter(read(rel))
                    skills.append({
                        "name": fm.get("name", name),
                        "description": fm.get("description", ""),
                        "plugin": plugin,
                        "kind": "command" if kind == "commands" else "skill",
                        "path": rel,
                    })
        base = os.path.join(REPO, "plugins", plugin, "agents")
        if os.path.isdir(base):
            for fname in sorted(os.listdir(base)):
                if not fname.endswith(".md"):
                    continue
                rel = f"plugins/{plugin}/agents/{fname}"
                fm = frontmatter(read(rel))
                agents.append({
                    "name": fm.get("name", fname[:-3]),
                    "description": fm.get("description", ""),
                    "plugin": plugin,
                    "kind": "agent",
                    "path": rel,
                })

    kinds = dict(re.findall(r"^## `([^`]+)` \((role|library|enforced)\)", read(MODULES), re.M))
    modules = [{"name": p, "kind": kinds.get(p, "unknown")} for p in plugins]

    # A skill and a command can share a bare name in one plugin (curate-wiki):
    # the skill is the alias target, the command is its user-invoked alias.
    by_name = {}
    for s in skills + agents:
        by_name.setdefault((s["plugin"], s["name"]), s)
    aliases, problems = [], []
    for line in read(REGISTRY).splitlines():
        m = re.match(r"^\| `([^`]+)` \| (capability|knowledge) \| `([^`]+)` \| `([^`]+)` \| (\w+) \|$", line)
        if not m:
            continue
        alias, type_, plugin, target, need = m.groups()
        hit = by_name.get((plugin, target))
        if hit is None:
            problems.append(f"alias {alias}: target {target} not found in {plugin}")
            continue
        aliases.append({
            "alias": alias,
            "type": type_,
            "plugin": plugin,
            "module_kind": kinds.get(plugin, "unknown"),
            "target": target,
            "target_kind": hit["kind"],
            "target_path": hit["path"],
            "need": need,
        })

    index = {
        "_meta": {
            "generated_by": "scripts/build-index.py",
            "do_not_edit": True,
            "sources": [REGISTRY, MODULES, "plugins/*/skills/*/SKILL.md",
                        "plugins/*/commands/*/SKILL.md", "plugins/*/agents/*.md"],
            "note": "Alias names are intent names for the repo owner, not a stable public API. "
                    "Hooks and the enforced module (guard) are not callable through this "
                    "index: reading the rules is not the guards running.",
            "reader": "scripts/toolkit.py list|resolve|show",
        },
        "modules": modules,
        "aliases": aliases,
        "skills": skills,
        "agents": agents,
    }
    return index, problems


def render(index):
    return json.dumps(index, indent=2, ensure_ascii=False) + "\n"


def main():
    check = "--check" in sys.argv[1:]
    index, problems = collect()
    for p in problems:
        print(f"FAIL: {p}", file=sys.stderr)
    if problems:
        return 1
    text = render(index)
    if check:
        current = read("index.json") if os.path.isfile(OUT) else ""
        if current != text:
            print("FAIL: index.json is stale; run scripts/build-index.py", file=sys.stderr)
            return 1
        print(f"index.json up to date ({len(index['aliases'])} aliases, "
              f"{len(index['skills'])} skills/commands, {len(index['agents'])} agents)")
        return 0
    with open(OUT, "w", encoding="utf-8") as f:
        f.write(text)
    print(f"wrote index.json ({len(index['aliases'])} aliases, "
          f"{len(index['skills'])} skills/commands, {len(index['agents'])} agents)")
    return 0


if __name__ == "__main__":
    sys.exit(main())
