#!/usr/bin/env python3
"""Check that a repo's DESIGN.md exists and follows the DESIGN.md model.

  python3 check_design_md.py <repo-root> [--css <glob>] [--json]

Checks and severities are listed in ../references/checks.md. Standard
library only. Exit 1 when any P0 or P1 finding exists, else 0.
"""
from __future__ import annotations

import glob
import json
import re
import subprocess
import sys
from pathlib import Path

PLACEHOLDERS = ("[DA COMPILARE]", "TODO")
REQUIRED_GROUPS = ("colors", "typography", "spacing", "motion", "rules")
VALUE_IN_COMMENT = re.compile(r"\d+(?:\.\d+)?\s?(?:px|ms|rem|em|%)")
COLOR_LITERAL = re.compile(r"#[0-9a-fA-F]{3,8}\b|\b(?:rgb|rgba|hsl|hsla|oklch|oklab|lab|lch)\(")


def split_frontmatter(text: str):
    if not text.startswith("---"):
        return None, text
    end = text.find("\n---", 3)
    if end == -1:
        return None, text
    return text[4:end], text[end + 4:]


def check(root: Path, css_glob: str | None):
    findings: list[tuple[str, str, str]] = []

    def add(sev: str, cid: str, msg: str):
        findings.append((sev, cid, msg))

    path = root / "DESIGN.md"
    if not path.is_file():
        add("P0", "C1", "DESIGN.md does not exist at the repo root")
        return findings
    text = path.read_text()
    if len(text.splitlines()) < 30 or any(p in text for p in PLACEHOLDERS):
        add("P0", "C1", "DESIGN.md is a placeholder (marker text or under 30 lines)")
        return findings

    front, body = split_frontmatter(text)
    if front is None:
        add("P0", "C2", "frontmatter missing or not closed with ---")
        return findings
    for key in ("name", "description"):
        if not re.search(rf"(?m)^{key}:", front):
            add("P0", "C2", f"frontmatter has no `{key}`")

    groups = set(re.findall(r"(?m)^([A-Za-z][\w-]*):", front))
    for g in REQUIRED_GROUPS:
        if g not in groups:
            add("P1", "C3", f"frontmatter has no `{g}` group")

    # C4 rules parse and ids are unique
    ids: list[str] = []
    in_rules = False
    for line in front.split("\n"):
        if re.match(r"^rules:\s*$", line):
            in_rules = True
            continue
        if in_rules:
            if line and not line.startswith(" "):
                break
            m = re.match(r"^\s+- (\{.*\})\s*$", line)
            if not m:
                if line.strip():
                    add("P1", "C4", f"rules line is not a one-line JSON object: {line.strip()[:60]}")
                continue
            try:
                obj = json.loads(m[1])
            except json.JSONDecodeError:
                add("P1", "C4", f"rules line is not valid JSON: {m[1][:60]}")
                continue
            missing = [k for k in ("id", "rule", "applies") if not obj.get(k)]
            if missing:
                add("P1", "C4", f"rule {obj.get('id', '?')} lacks {', '.join(missing)}")
            rid = str(obj.get("id", ""))
            if not rid.startswith("R-"):
                add("P1", "C4", f"rule id `{rid}` does not start with R-")
            ids.append(rid)
    dupes = {i for i in ids if ids.count(i) > 1}
    if dupes:
        add("P1", "C4", f"duplicate rule ids: {', '.join(sorted(dupes))}")

    # C5 generated-table markers
    for name in re.findall(r"<!-- design:([\w-]+) -->", body):
        m = re.search(rf"<!-- design:{name} -->(.*?)<!-- /design:{name} -->", body, re.S)
        if not m:
            add("P1", "C5", f"marker `{name}` has no closing marker")
        elif "|" not in m[1]:
            add("P1", "C5", f"generated block `{name}` is empty (run the sync command)")

    # C6 project drift command
    pkg = root / "package.json"
    if pkg.is_file():
        try:
            scripts = json.loads(pkg.read_text()).get("scripts", {})
        except json.JSONDecodeError:
            scripts = {}
        if "design:check" in scripts:
            r = subprocess.run(["npm", "run", "-s", "design:check"], cwd=root,
                               capture_output=True, text=True)
            if r.returncode != 0:
                tail = (r.stdout + r.stderr).strip().splitlines()[-1:] or ["failed"]
                add("P1", "C6", f"design:check failed: {tail[0][:100]}")

    # C7 values in frontmatter comments
    for n, line in enumerate(front.split("\n"), 2):
        if "#" in line and not line.lstrip().startswith("#"):
            comment = line.split("#", 1)[1]
            if VALUE_IN_COMMENT.search(comment):
                add("P2", "C7", f"line {n}: a comment carries a value; make it a field")

    # C8 long paragraphs
    for para in re.split(r"\n\s*\n", body):
        p = para.strip()
        if not p or p.startswith(("|", "#", "<!--", "```", "-", "*")):
            continue
        words = len(p.split())
        if words > 60:
            add("P2", "C8", f"paragraph of {words} words: {p[:50]!r}")

    # C9 colour literals outside custom-property declarations
    if css_glob:
        for f in sorted(glob.glob(str(root / css_glob), recursive=True)):
            for n, line in enumerate(Path(f).read_text().split("\n"), 1):
                code = re.sub(r"/\*.*?\*/", "", line)
                if re.match(r"\s*--[\w-]+\s*:", code):
                    continue
                if COLOR_LITERAL.search(code):
                    add("P2", "C9", f"{Path(f).relative_to(root)}:{n} colour literal outside a token")
    return findings


def main(argv: list[str]) -> int:
    args = [a for a in argv[1:] if not a.startswith("--")]
    css = None
    if "--css" in argv:
        css = argv[argv.index("--css") + 1]
        args = [a for a in args if a != css]
    if not args:
        print(__doc__)
        return 2
    findings = check(Path(args[0]).resolve(), css)
    blocking = [f for f in findings if f[0] in ("P0", "P1")]
    if "--json" in argv:
        print(json.dumps([{"severity": s, "check": c, "message": m} for s, c, m in findings]))
    else:
        for s, c, m in findings:
            print(f"{s} {c} {m}")
        verdict = "BLOCKED" if any(f[0] == "P0" for f in findings) else (
            "OFF-MODEL" if blocking else "COMPLIANT")
        print(f"verdict: {verdict} ({len(findings)} finding(s))")
    return 1 if blocking else 0


if __name__ == "__main__":
    sys.exit(main(sys.argv))
