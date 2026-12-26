#!/usr/bin/env python3
"""Contract checks for plugins/*/workflows/*.yml and plugin manifests. One problem per line."""
import glob
import json
import os
import re
import sys

root = sys.argv[1]
skills = {os.path.basename(os.path.dirname(p)) for p in glob.glob(f"{root}/plugins/*/skills/*/SKILL.md")}


registry = open(f"{root}/plugins/management/registry.md", encoding="utf-8").read()
aliases = set(re.findall(r"^\| `([\w-]+)` \| (?:knowledge|capability) \|", registry, re.M))
commands = {os.path.basename(os.path.dirname(p)) for p in glob.glob(f"{root}/plugins/admin/commands/*/SKILL.md")}


def names(block, key):
    """Names listed under `key:` at any depth inside a block, as `- x` items or `[a, b]`."""
    found = []
    for m in re.finditer(rf"^( *){key}:[ \t]*(.*)$", block, re.M):
        inline = m.group(2).strip()
        if inline:
            found += [x.strip() for x in inline.strip("[]").split(",") if x.strip()]
            continue
        for line in block[m.end():].split("\n")[1:]:
            item = re.match(rf"^{m.group(1)}  +- (.+)$", line)
            if not item:
                break
            found.append(item.group(1).strip())
    return found


def section(text, key):
    m = re.search(rf"^{key}:\n((?:[ \t].*\n?|\n)*)", text, re.M)
    return m.group(1) if m else ""


for path in sorted(glob.glob(f"{root}/plugins/*/workflows/*.yml")):
    rel = os.path.relpath(path, root)
    text = open(path, encoding="utf-8").read()
    for name in re.findall(r"^ *(?:- )?skill: *([\w-]+)", text, re.M):
        if name not in skills | aliases:
            print(f"{rel}: skill '{name}' is neither a skill folder nor a registry alias")

    inputs = set(re.findall(r"^  - name: *([\w-]+)", section(text, "inputs"), re.M))
    steps = {}
    for block in re.split(r"^  - id: *", section(text, "steps"), flags=re.M)[1:]:
        sid = block.split("\n", 1)[0].strip()
        steps[sid] = set(names(block, "outputs"))
    for name in re.findall(r"\{\{ *inputs\.([\w-]+)", text):
        if name not in inputs:
            print(f"{rel}: inputs.{name} is used but not declared")
    for step, name in re.findall(r"\{\{ *steps\.([\w-]+)\.outputs\.([\w-]+)", text):
        if name not in steps.get(step, set()):
            print(f"{rel}: steps.{step}.outputs.{name} is used but the step does not declare it")

    depends = section(text, "depends_on")
    if os.path.basename(path)[len("use-case-"):-4] in commands and re.search(r"^  - skill:", depends, re.M) and "Holds the rules" not in depends:
        print(f"{rel}: no dependency is marked as holding the rules")

for manifest in sorted(glob.glob(f"{root}/plugins/*/.claude-plugin/plugin.json") + glob.glob(f"{root}/plugins/*/plugin.json")):
    base = os.path.dirname(manifest)
    if base.endswith(".claude-plugin"):
        base = os.path.dirname(base)
    data = json.load(open(manifest, encoding="utf-8"))
    paths = list(data.get("skills") or [])
    hermes = data.get("extensions", {}).get("com.nousresearch.hermes", {})
    if "skills" in hermes:
        paths.append(hermes["skills"])
    for p in paths:
        if not os.path.isdir(os.path.join(base, p)):
            print(f"{os.path.relpath(manifest, root)}: skills path '{p}' does not exist")
