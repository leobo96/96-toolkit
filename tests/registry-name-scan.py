#!/usr/bin/env python3
"""List every place a plugin names another plugin, or a skill, agent or command another plugin owns.
Usage: registry-name-scan.py <repo-root> [plugin ...]   Prints `plugin<TAB>path:line<TAB>name<TAB>owner`.
Names are descriptive now (no brand prefix), so only backticked names count:
a bare word like `main` or `product` is usually prose, not a reference.
Skipped: the registry plugin (management, its job is to name everyone), the
agent manifests and soul skills (agents preload capability skills by name, by design), evals,
commands (user-invoked aliases name their target skill), and the pairs in
tests/registry-name-allowlist.txt (`path|name`, `#` comments)."""
import collections, os, re, sys
root = sys.argv[1]; only = set(sys.argv[2:])
pdir = os.path.join(root, 'plugins'); plugins = sorted(os.listdir(pdir))
owners = collections.defaultdict(set)
for p in plugins:
    for sub in ('skills', 'commands'):
        d = os.path.join(pdir, p, sub)
        if os.path.isdir(d):
            for n in os.listdir(d):
                if not os.path.islink(os.path.join(d, n)):
                    owners[n].add(p)
    d = os.path.join(pdir, p, 'agents')
    if os.path.isdir(d):
        for n in os.listdir(d):
            if n.endswith('.md'):
                owners[n[:-3]].add(p)
names = sorted(list(owners) + plugins, key=len, reverse=True)
pat = re.compile(r'`(' + '|'.join(map(re.escape, names)) + r')`')
allow = set()
af = os.path.join(root, 'tests', 'registry-name-allowlist.txt')
if os.path.isfile(af):
    for l in open(af):
        l = l.strip()
        if l and not l.startswith('#'):
            allow.add(l)
for p in plugins:
    if p == 'management' or (only and p not in only):
        continue
    for dp, dn, fs in os.walk(os.path.join(pdir, p)):
        rel_dir = os.path.relpath(dp, os.path.join(pdir, p))
        if re.search(r'(^|/)evals?(/|$)', rel_dir) or rel_dir.startswith(('commands', 'agents')) or re.search(r'^skills/[^/]*(-agent-soul|-template-design[^/]*)(/|$)', rel_dir):
            continue
        for f in fs:
            if not f.endswith(('.md', '.sh', '.py', '.json', '.tsv')):
                continue
            path = os.path.join(dp, f); rel = os.path.relpath(path, root)
            for i, l in enumerate(open(path, errors='ignore'), 1):
                for m in pat.finditer(l):
                    n = m.group(1)
                    o = {n} if n in plugins else owners[n]
                    if p in o or f"{rel}|{n}" in allow:
                        continue
                    print(f"{p}\t{rel}:{i}\t{n}\t{','.join(sorted(o))}")
