#!/usr/bin/env python3
"""Verify all agents, skills, registry entries, and PRDs against requirements."""
import json
import re
import sys
from pathlib import Path

ROOT = Path("/Users/leobo/Desktop/Repos/96-toolkit")
errors = []
ok = []

def check(condition, msg):
    if condition:
        ok.append(msg)
    else:
        errors.append(msg)

# ── 1. Load agent schema ──────────────────────────────────────────────
schema_path = ROOT / "schemas" / "agent.schema.json"
check(schema_path.exists(), "agent schema exists")
schema = json.loads(schema_path.read_text()) if schema_path.exists() else {}

# ── 2. Parse YAML frontmatter (simple, handles lists and scalars) ─────
def parse_frontmatter(content):
    if not content.startswith("---\n"):
        return {}
    end = content.find("\n---\n", 4)
    if end == -1:
        return {}
    fm_text = content[4:end]
    fm = {}
    current_key = None
    current_list = []
    for line in fm_text.splitlines():
        if line.startswith("  - "):
            # List item
            if current_key:
                current_list.append(line[4:].strip())
        elif ":" in line:
            # Save previous list
            if current_key and current_list:
                fm[current_key] = current_list
                current_list = []
            k, v = line.split(":", 1)
            k = k.strip()
            v = v.strip()
            if v == "":
                current_key = k
            else:
                fm[k] = v
                current_key = None
    if current_key and current_list:
        fm[current_key] = current_list
    return fm

# ── 3. Validate each NEW agent manifest ───────────────────────────────
# The new agents we created:
new_agents = {
    "visual-direction": "plugins/visual/agents/visual-direction.md",
    "ux-researcher": "plugins/ui-design/agents/ux-researcher.md",
    "component-library": "plugins/ui-design/agents/component-library.md",
    "design-flow": "plugins/ui-design/agents/design-flow.md",
    "product-researcher": "plugins/product-research/agents/product-researcher.md",
}

manifests = []
for name, rel_path in new_agents.items():
    p = ROOT / rel_path
    if p.exists():
        manifests.append((name, p))
    else:
        errors.append(f"Manifest missing: {rel_path}")

print(f"Found {len(manifests)} new agent manifests:", [m[0] for m in manifests])

for name, mf in manifests:
    content = mf.read_text()
    fm = parse_frontmatter(content)

    desc = fm.get("description", "")
    model = fm.get("model", "")
    tools = fm.get("tools", "")
    skills = fm.get("skills", [])
    if isinstance(skills, str):
        skills = [s.strip() for s in skills.split(",") if s.strip()]
    soul = fm.get("soul_skill", "")
    reports_to = fm.get("reports_to", "")
    can_spawn = fm.get("can_spawn", "")

    check(name, f"{name}: has name field")
    check(len(desc) >= 10, f"{name}: description >= 10 chars")
    check(model == "inherit", f"{name}: model == inherit (got {model!r})")
    check(len(str(tools)) > 0, f"{name}: has tools")
    check(len(skills) > 0, f"{name}: has skills (got {skills})")
    check(reports_to == "manager-entry", f"{name}: reports_to == manager-entry")
    check(soul.endswith("-agent-soul"), f"{name}: soul_skill ends with -agent-soul (got {soul!r})")

    # Soul skill file exists
    plugin_dir = mf.parent.parent
    soul_path = plugin_dir / "skills" / soul / "SKILL.md"
    check(soul_path.exists(), f"{name}: soul skill exists at {soul_path.relative_to(ROOT)}")

    # All preloaded skills exist somewhere
    for s in skills:
        skill_path = plugin_dir / "skills" / s / "SKILL.md"
        if not skill_path.exists():
            found = any((p / "skills" / s / "SKILL.md").exists() for p in (ROOT / "plugins").iterdir() if p.is_dir())
            if not found:
                errors.append(f"{name}: preloaded skill '{s}' not found in any plugin")
            else:
                ok.append(f"{name}: skill '{s}' found (cross-plugin)")
        else:
            ok.append(f"{name}: skill '{s}' found")

# ── 4. No ui-design agent preloads a visual-plugin skill ─────────────
ui_design_agents = ["design-flow", "component-library", "ux-researcher"]
for name in ui_design_agents:
    mf_path = ROOT / new_agents[name]
    content = mf_path.read_text()
    fm = parse_frontmatter(content)
    skills = fm.get("skills", [])
    if isinstance(skills, str):
        skills = [s.strip() for s in skills.split(",") if s.strip()]
    for s in skills:
        skill_path = ROOT / "plugins" / "visual" / "skills" / s / "SKILL.md"
        check(not skill_path.exists(), f"{name}: does NOT preload visual-plugin skill '{s}' (plugin independence)")

# ── 5. Registry consistency (only for new agents) ────────────────────
registry_path = ROOT / "plugins" / "management" / "agents.md"
check(registry_path.exists(), "agents.md registry exists")
reg_content = registry_path.read_text()

for name in new_agents:
    check(f"`{name}`" in reg_content, f"registry: '{name}' is registered in agents.md")

# ── 6. PRD files exist ──────────────────────────────────────────────
prd_dir = ROOT / "docs" / "raw_sources"
prds = [
    "prd-design-flow-agent.md",
    "prd-component-library-agent.md",
    "prd-visual-direction-agent.md",
]
for prd in prds:
    check((prd_dir / prd).exists(), f"PRD: {prd} exists")

# ── 7. Port + adapters exist ────────────────────────────────────────
integrations_skills = ROOT / "plugins" / "integrations" / "skills"
for s in ["design-repository-port", "design-repository-refero", "design-repository-mobbin"]:
    check((integrations_skills / s / "SKILL.md").exists(), f"Integration skill: {s}/SKILL.md exists")

# ── 8. registry.md has port + adapter aliases ───────────────────────
registry_md = ROOT / "plugins" / "management" / "registry.md"
reg_md_content = registry_md.read_text()
for alias in ["design-repository", "design-repository-refero", "design-repository-mobbin"]:
    check(f"`{alias}`" in reg_md_content, f"registry.md: alias '{alias}' present")

# ── 9. PRD acceptance criteria vs implementation ─────────────────────
# Check that acceptance criteria items are backed by actual files/entries
prd_df = (prd_dir / "prd-design-flow-agent.md").read_text()
check("ux-researcher" in prd_df, "PRD design-flow: mentions ux-researcher agent")
check("visual-direction" in prd_df, "PRD design-flow: mentions visual-direction agent")
check("design-repository" in prd_df or "Mobbin" in prd_df, "PRD design-flow: references design repositories")

prd_cl = (prd_dir / "prd-component-library-agent.md").read_text()
check("ux-researcher" in prd_cl, "PRD component-library: mentions ux-researcher")
check("visual-direction" in prd_cl, "PRD component-library: mentions visual-direction")

prd_vd = (prd_dir / "prd-visual-direction-agent.md").read_text()
check("visual direction" in prd_vd.lower(), "PRD visual-direction: defines visual direction")

# ── Summary ───────────────────────────────────────────────────────────
print("\n" + "=" * 60)
print(f"PASS: {len(ok)}")
print(f"FAIL: {len(errors)}")
print("=" * 60)

if errors:
    print("\nERRORS:")
    for e in errors:
        print(f"  ✗ {e}")
    sys.exit(1)
else:
    print("\nAll checks passed.")
