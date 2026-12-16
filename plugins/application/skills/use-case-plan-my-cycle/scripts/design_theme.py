#!/usr/bin/env python3
"""Extract a page theme from a repo's DESIGN.md (stdlib only).

Reads the YAML front matter (colors, typography, rounded, spacing) and, when the
file has a "Dark theme" table, the dark values. Prints theme JSON for
`render_plan_html.py --theme`. A role the file does not define is left out and
named in `warnings`; the renderer then keeps its neutral default for that role.

Usage:
    design_theme.py path/to/DESIGN.md > theme.json
"""
import json
import re
import sys

# light role -> DESIGN.md color token (first one present wins)
LIGHT_ROLES = {
    "ground": ["page-ground"],
    "paper": ["paper"],
    "inset": ["surface-inset", "wash"],
    "group": ["surface-group"],
    "line": ["line"],
    "line-strong": ["line-strong"],
    "ink": ["ink"],
    "ink-secondary": ["ink-secondary"],
    "ink-tertiary": ["ink-tertiary"],
    "accent": ["signal-blue-hover", "signal-blue"],
    "accent-ink": ["signal-blue-ink"],
    "info-surface": ["info-surface"],
    "info-tint": ["info-tint"],
    "success": ["success"],
    "success-tint": ["success-tint"],
    "warning": ["warning"],
    "warning-tint": ["warning-tint"],
    "error": ["error"],
    "error-tint": ["error-tint"],
}
TYPE_ROLES = ["title-1", "title-page", "title-2", "title-3", "body-lg", "body", "label-sm", "caption", "overline", "tag", "mono"]


def front_matter(text):
    match = re.match(r"^---\n(.*?)\n---\n", text, re.S)
    return match.group(1) if match else ""


def clean(value):
    """A YAML scalar: quoted text up to its closing quote, or plain text up to ` #`."""
    value = value.strip()
    if value and value[0] in "'\"":
        end = value.find(value[0], 1)
        return value[1:end] if end > 0 else value[1:]
    return re.sub(r"\s+#.*$", "", value).strip()


def parse_yaml(block):
    """Two-level YAML subset: `section:` then `key: "value"` or `key:` with nested `sub: value` lines."""
    data, section, key = {}, None, None
    for raw in block.splitlines():
        if not raw.strip() or raw.lstrip().startswith("#"):
            continue
        indent = len(raw) - len(raw.lstrip())
        name, _, value = raw.strip().partition(":")
        value = clean(value)
        if indent == 0:
            section, key = name, None
            data[section] = {} if not value else value
        elif indent == 2 and isinstance(data.get(section), dict):
            if value == "":
                key = name
                data[section][key] = {}
            else:
                key = None
                data[section][name] = value
        elif indent == 4 and key and isinstance(data[section].get(key), dict):
            data[section][key][name] = value
    return data


def dark_theme(text):
    """Best-effort read of the `### Dark theme` table; returns (roles, warnings)."""
    match = re.search(r"### Dark theme\n(.*?)(?=\n### |\n## )", text, re.S)
    if not match:
        return {}, ["no Dark theme section: the page is light only"]
    colors = {}
    for row in match.group(1).splitlines():
        cells = [c.strip() for c in row.strip().strip("|").split("|")]
        if len(cells) != 3 or cells[0] in ("Role", "---"):
            continue
        tokens = re.findall(r"`([^`]+)`", cells[1])
        values = re.findall(r"(?:oklch|rgb)\([^)]*\)|#[0-9a-fA-F]{6}", cells[2])
        if tokens and len(tokens) == len(values) and "*" not in "".join(tokens):
            colors.update(zip(tokens, values))
        elif tokens and tokens[0].startswith("gray-neutral"):
            first = re.search(r"oklch\(([\d.]+) ([\d.]+) ([\d.]+)\)", cells[2])
            more = re.findall(r"`([\d.]+ [\d.]+)`", cells[2])
            if first and len(more) == 3:
                hue = first.group(3)
                found = [first.group(0)] + [f"oklch({pair} {hue})" for pair in more]
                colors.update(zip(["ink-900", "ink-600", "ink-500", "ink-400"], found))
        elif tokens and "{tone}" in tokens[0]:
            triples = re.findall(r"(?:oklch\()?([\d.]+ [\d.]+ [\d.]+)\)?", cells[2].split(";")[0])
            for tone, triple in zip(["error", "success", "warning"], triples):
                colors[tone] = f"oklch({triple})"
        elif tokens and tokens[0] == "line-subtle":
            rgb = re.search(r"rgb\((\d+ \d+ \d+)\)", cells[2])
            alphas = re.findall(r"(\d+)%", cells[2])
            if rgb and len(alphas) >= 3:
                for token, alpha in zip(["line-subtle", "line", "line-strong"], alphas):
                    colors[token] = f"rgb({rgb.group(1)} / {int(alpha) / 100})"
    pick = lambda *names: next((colors[n] for n in names if n in colors), None)
    roles = {
        "ground": pick("surface-page"), "paper": pick("surface"), "inset": pick("surface-raised"),
        "group": pick("surface-group"), "line": pick("line"), "line-strong": pick("line-strong"),
        "ink": pick("ink-900"), "ink-secondary": pick("ink-600"), "ink-tertiary": pick("ink-500"),
        "accent": pick("mark"), "accent-ink": pick("mark"),
    }
    for tone in ("error", "success", "warning"):
        if tone in colors:
            roles[tone] = colors[tone]
            roles[f"{tone}-tint"] = f"color-mix(in oklch, {colors[tone]} 18%, transparent)"
    if roles.get("accent"):
        roles["info-tint"] = f"color-mix(in oklch, {roles['accent']} 18%, transparent)"
        roles["info-surface"] = f"color-mix(in oklch, {roles['accent']} 10%, transparent)"
    roles = {k: v for k, v in roles.items() if v}
    warnings = [] if len(roles) >= 16 else ["dark table only partly read: " + ", ".join(sorted(roles))]
    return roles, warnings


def type_scale(section):
    out = {}
    for role in TYPE_ROLES:
        spec = section.get(role)
        if isinstance(spec, dict) and "fontSize" in spec:
            out[role] = {
                "size": spec["fontSize"], "line": spec.get("lineHeight", "1.5"),
                "weight": spec.get("fontWeight", "400"), "tracking": spec.get("letterSpacing", "normal"),
            }
    return out


def main():
    if len(sys.argv) != 2:
        print(__doc__, file=sys.stderr)
        return 2
    text = open(sys.argv[1], encoding="utf-8").read()
    data = parse_yaml(front_matter(text))
    colors, warnings = data.get("colors", {}), []
    light = {}
    for role, names in LIGHT_ROLES.items():
        found = next((colors[n] for n in names if n in colors), None)
        if found:
            light[role] = found
        else:
            warnings.append(f"light role '{role}' not defined")
    dark, dark_warnings = dark_theme(text)
    rounded = data.get("rounded", {})
    theme = {
        "source": sys.argv[1],
        "name": data.get("name", ""),
        "light": light,
        "dark": dark,
        "type": type_scale(data.get("typography", {})),
        "radius": {k: rounded[k] for k in ("card", "badge", "control") if k in rounded},
        "spacing": {k: v for k, v in data.get("spacing", {}).items() if k in ("section", "grid", "xl", "md")},
        "warnings": warnings + dark_warnings,
    }
    print(json.dumps(theme, indent=2, ensure_ascii=False))
    return 0


if __name__ == "__main__":
    sys.exit(main())
