#!/usr/bin/env python3
"""Build organized wiki pages from raw sources.

Raw sources are the source of content. Wiki pages organize that content
by plugin section with navigation — each page shows skills from relevant
plugins, with links to skill folders.
"""

import os
import re
from pathlib import Path

RAW = Path("docs/raw_sources")
WIKI = Path("docs/wiki")

PLUGINS_DIR = Path("plugins")

# Build plugin → skills mapping. Symlinked entries under skills/ are
# command aliases (admin), not skills, so they are excluded.
def get_plugin_skills():
    mapping = {}
    for plugin_dir in sorted(PLUGINS_DIR.iterdir()):
        if not plugin_dir.is_dir():
            continue
        skills_dir = plugin_dir / "skills"
        if skills_dir.is_dir():
            skills = sorted(
                d.name for d in skills_dir.iterdir()
                if d.is_dir() and not d.is_symlink()
            )
        else:
            skills = []
        mapping[plugin_dir.name] = skills
    return mapping

PLUGIN_SKILLS = get_plugin_skills()
SKILL_PLUGIN = {
    skill: plugin for plugin, skills in PLUGIN_SKILLS.items() for skill in skills
}
# Commands live in the commands/ folder of the plugin that owns the capability.
COMMANDS = {}
for _cmd_dir in sorted(PLUGINS_DIR.glob("*/commands/*")):
    if _cmd_dir.is_dir():
        COMMANDS.setdefault(_cmd_dir.name, _cmd_dir.parent.parent.name)
AGENTS = sorted(f.stem for f in (RAW / "agents").glob("*.md"))

# The viewer resolves links root-relative within docs/wiki/<lang>/, so
# wiki-internal links are written that way (skills/<name>.md) on every
# page, and repo paths step out of the language folder (../../../).
def rewrite_links(content):
    """Point raw-source links at wiki pages or at real repo paths."""
    def skill_or_command(match):
        label, kind, name = match.group(1), match.group(2), match.group(3)
        if kind == "skills" and name in SKILL_PLUGIN:
            return f"[{label}](skills/{name}.md)"
        if name in COMMANDS:
            return f"[{label}](../../../plugins/{COMMANDS[name]}/commands/{name}/)"
        # Target does not exist in the repo (e.g. the stale init-design
        # alias): keep the label, drop the dead link.
        return label

    content = re.sub(
        r"\[([^\]]+)\]\((skills|commands)/([a-z0-9-]+)/\)",
        skill_or_command, content,
    )
    content = re.sub(
        r"\]\((plugins/[^)]+)\)", r"](../../../\1)", content,
    )
    def bare_page(match):
        label, name = match.group(1), match.group(2)
        if name in AGENTS:
            return f"[{label}](agents/{name}.md)"
        if name == "skills":
            return f"[{label}](concepts/skills.md)"
        return match.group(0)

    content = re.sub(r"\[([^\]]+)\]\(([a-z0-9-]+)\.md\)", bare_page, content)
    return content

def skill_links(skills, base="skills/"):
    """Generate markdown links for skills."""
    lines = []
    for s in skills:
        lines.append(f"- [`{s}`]({base}{s}.md)")
    return "\n".join(lines)

def plugin_section(plugin_name):
    """Generate a plugin navigation section."""
    skills = PLUGIN_SKILLS.get(plugin_name, [])
    if not skills:
        return f"## Plugin: `{plugin_name}`\n\n*(no skills listed)*\n"
    lines = [
        f"## Plugin: `{plugin_name}`",
        "",
        f"**{len(skills)} skill(s):**",
        "",
        skill_links(skills),
        ""
    ]
    return "\n".join(lines)

def read_raw(filename):
    path = RAW / filename
    if path.exists():
        return rewrite_links(path.read_text(encoding="utf-8"))
    stub = SKILL_STUBS.get(Path(filename).stem)
    if stub is not None:
        return rewrite_links(stub)
    return f"# {filename}\n\nSource not found.\n"

def strip_existing_navigation(content):
    """Remove any existing 'Plugin navigation' section from raw content."""
    pattern = r"\n---\n\n## Plugin navigation\n.*$"
    return re.sub(pattern, "", content, flags=re.DOTALL)

def build_page(title, sections, plugin_names):
    """Build a wiki page with title, content sections, and plugin navigation."""
    lines = [f"# {title}", ""]
    
    for section_title, content in sections:
        lines.append(f"## {section_title}")
        lines.append("")
        lines.append(content)
        lines.append("")
    
    # Add plugin navigation sections
    lines.append("---\n")
    for plugin_name in plugin_names:
        lines.append(plugin_section(plugin_name))
    
    return "\n".join(lines)

def write_wiki_page(lang, wiki_path, title, sections, plugin_names):
    """Write an organized wiki page."""
    full_path = WIKI / lang / wiki_path
    full_path.parent.mkdir(parents=True, exist_ok=True)
    content = build_page(title, sections, plugin_names)
    full_path.write_text(content, encoding="utf-8")
    print(f"  {lang}/{wiki_path}")

# List of (raw_source_file, wiki_page_path, page_title, [plugin names])
# Multiple entries can map to the same wiki page - they get concatenated with H2 headers
PAGE_MAP = [
    # Concepts
    ("repo-values.md", "concepts/how-the-repo-evolved.md", "How the repo evolved", []),
    ("ORGANOGRAM_TARGET_STATE.md", "concepts/org-model.md", "Organigram — target state", []),
    ("layout.md", "concepts/policy-and-mechanism.md", "Policy and mechanism", []),
    ("enforcement.md", "concepts/policy-and-mechanism.md", "Rule to enforcer map", ["dev-ex"]),
    ("visual-designing.md", "concepts/visual-designing.md", "Visual design", ["visual"]),
    ("skills.md", "concepts/skills.md", "Skills", []),
    ("skills-by-intent.md", "concepts/skills-by-intent.md", "Skills by intent", []),
    ("harness-mapping.md", "concepts/repo-vocabulary.md", "Repo vocabulary", ["dev-ex"]),
    
    # Domains
    ("skill-use-case-gap-analysis.md", "domains/devex.md", "DevEx", ["dev-ex"]),
    ("companions.md", "domains/product-team.md", "Product team", ["product-research"]),
    ("plan-plugin-subfolder.md", "domains/platform-and-release.md", "Platform & release", ["platform"]),
    ("plugin-reorganization-plan.md", "domains/product-ops.md", "Plugin reorganization plan", ["product-research"]),
    ("REORGANIZATION_PROPOSAL.md", "domains/product-ops.md", "Reorganization proposal", ["product-research"]),
    ("role-mismatch-audit-plan.md", "domains/quality-and-security.md", "Quality & security", ["qa", "security"]),
    ("communication.md", "domains/tech-lead-and-routing.md", "Tech lead & routing-doing", ["management"]),
    
    # Infrastructure
    ("adapters.md", "infrastructure/guard-hooks.md", "Guard hooks", ["guard"]),
    ("settings.md", "infrastructure/tests-evals-and-releasing.md", "Tests, evals & releasing", ["dev-ex"]),
    ("enforcement.md", "infrastructure/lint-and-enforcement.md", "Lint & enforcement", ["guard"]),
    ("harness-mapping.md", "infrastructure/setup-and-prerequisites.md", "Setup & prerequisites", ["dev-ex"]),
    ("settings.md", "domains/docs-and-shared-skills.md", "Docs & shared skills", ["documentation"]),
    
    # Plugins - each plugin gets its own page with skill navigation
    ("plugins/delivery.md", "plugins/delivery.md", "delivery", ["delivery"]),
    ("plugins/copywriting.md", "plugins/copywriting.md", "copywriting", ["copywriting"]),
    ("plugins/dev-ex.md", "plugins/dev-ex.md", "dev-ex", ["dev-ex"]),
    ("plugins/documentation.md", "plugins/documentation.md", "documentation", ["documentation"]),
    ("plugins/engineering.md", "plugins/engineering.md", "engineering", ["engineering"]),
    ("plugins/management.md", "plugins/management.md", "management", ["management"]),
    ("plugins/platform.md", "plugins/platform.md", "platform", ["platform"]),
    ("plugins/admin.md", "plugins/admin.md", "admin", ["admin"]),
    ("plugins/release.md", "plugins/release.md", "release", ["release"]),
    ("plugins/triage.md", "plugins/triage.md", "triage", ["triage"]),
    ("plugins/product-research.md", "plugins/product-research.md", "product-research", ["product-research"]),
    ("plugins/qa.md", "plugins/qa.md", "qa", ["qa"]),
    ("plugins/security.md", "plugins/security.md", "security", ["security"]),
    ("plugins/session.md", "plugins/session.md", "session", ["session"]),
    ("plugins/ui-design.md", "plugins/ui-design.md", "ui-design", ["ui-design"]),
    ("plugins/visual.md", "plugins/visual.md", "visual", ["visual"]),
    ("plugins/integrations.md", "plugins/integrations.md", "integrations", ["integrations"]),
    ("plugins/guard.md", "plugins/guard.md", "guard", ["guard"]),
]

# Add skill pages: one per real skill. Skills without a raw source page
# get the same stub shape built from their SKILL.md frontmatter.
def skill_stub(plugin_name, skill_name):
    skill_md = PLUGINS_DIR / plugin_name / "skills" / skill_name / "SKILL.md"
    description = ""
    if skill_md.exists():
        text = skill_md.read_text(encoding="utf-8")
        match = re.search(r"^description:\s*(.+)$", text, flags=re.MULTILINE)
        if match:
            description = match.group(1).strip().strip("\"'")
    return (
        f"# {skill_name}\n\n{description}\n\n"
        f"Plugin: `{plugin_name}`\n\n"
        f"## Source\nLocation: `plugins/{plugin_name}/skills/{skill_name}`\n\n"
        f"## Capabilities\n\nSee `SKILL.md` frontmatter `capabilities` block "
        f"for inputs, outputs, preconditions, effects, and eval.\n\n"
        f"## References\n"
        f"- [SKILL.md](plugins/{plugin_name}/skills/{skill_name}/SKILL.md)\n"
        + "".join(
            f"- [{ref.name}](plugins/{plugin_name}/skills/{skill_name}/references/{ref.name})\n"
            for ref in sorted((PLUGINS_DIR / plugin_name / "skills" / skill_name / "references").glob("*.md"))
        )
    )

SKILL_STUBS = {}
for plugin_name, skills in PLUGIN_SKILLS.items():
    for skill_name in skills:
        if not (RAW / "skills" / f"{skill_name}.md").exists():
            SKILL_STUBS[skill_name] = skill_stub(plugin_name, skill_name)
        PAGE_MAP.append(
            (f"skills/{skill_name}.md", f"skills/{skill_name}.md",
             skill_name, [plugin_name])
        )

# Add agent pages
agents_raw_dir = RAW / 'agents'
if agents_raw_dir.exists():
    for agent_file in sorted(agents_raw_dir.glob('*.md')):
        agent_name = agent_file.stem
        PAGE_MAP.append(
            (f"agents/{agent_file.name}", f"agents/{agent_file.name}", agent_name, [])
        )

def main():
    # Group raw sources by wiki page (for pages with multiple sources)
    pages = {}
    for raw_file, wiki_path, title, plugins in PAGE_MAP:
        if wiki_path not in pages:
            pages[wiki_path] = {"title": title, "sections": [], "plugins": set()}
        pages[wiki_path]["sections"].append((raw_file, title))
        pages[wiki_path]["plugins"].update(plugins)
    
    expected = set(pages) | {"README.md"}
    for lang in ["en", "it"]:
        # Remove stale generated pages (e.g. pre-rename leo-*.md);
        # Only markdown pages are generated; other files stay.
        removed = 0
        for md_file in sorted((WIKI / lang).rglob("*.md")):
            if md_file.relative_to(WIKI / lang).as_posix() not in expected:
                md_file.unlink()
                removed += 1
        if removed:
            print(f"  {lang}: removed {removed} stale page(s)")
        # Write each mapped page
        for wiki_path, page_info in pages.items():
            sections = []
            for raw_file, section_title in page_info["sections"]:
                content = read_raw(raw_file)
                content = strip_existing_navigation(content)
                sections.append((section_title, content))
            
            write_wiki_page(lang, wiki_path, page_info["title"], sections, sorted(page_info["plugins"]))
        
        # Write README index
        readme = """# 96 Toolkit

This wiki explains the **plugins** that make a coding agent work like a small software house.

Each plugin is a distinct role — product, QA, security, platform, DevEx, and more. The tech lead assigns and routes each request to the right role.

Skills speak in concepts; every repo provides its own values. Guard hooks block the costliest mistakes before they happen.

The wiki is curated from `docs/raw_sources/` and from the skills and agents of the plugins themselves.

## Plugin navigation

"""
        for plugin_name in sorted(PLUGIN_SKILLS.keys()):
            skills = PLUGIN_SKILLS[plugin_name]
            readme += f"### `{plugin_name}` ({len(skills)} skill{'s' if len(skills) != 1 else ''})\n"
            if skills:
                readme += skill_links(skills) + "\n"
            else:
                readme += "*(no skills)*\n"
            readme += "\n"
        
        readme += """
## Layers

| Layer | Plugins | Purpose |
|---|---|---|
| Domain | `admin`, `copywriting`, `delivery`, `dev-ex`, `documentation`, `engineering`, `management`, `platform`, `integrations`, `product-research`, `qa`, `release`, `security`, `session`, `triage`, `ui-design`, `visual` | Core orchestratable skills — atomic capabilities that use cases compose |
| Infra | `guard` | Cross-repo adaptation plumbing — hooks and lint rules |

## Concepts

- [How the repo evolved](concepts/how-the-repo-evolved.md)
- [Org model](concepts/org-model.md)
- [Policy and mechanism](concepts/policy-and-mechanism.md)
- [Repo vocabulary](concepts/repo-vocabulary.md)
- [Visual design](concepts/visual-designing.md)
- [Skills](concepts/skills.md)
- [Skills by intent](concepts/skills-by-intent.md)

## Domains

- [DevEx](domains/devex.md)
- [Docs & shared skills](domains/docs-and-shared-skills.md)
- [Platform & release](domains/platform-and-release.md)
- [Product ops](domains/product-ops.md)
- [Product team](domains/product-team.md)
- [Quality & security](domains/quality-and-security.md)
- [Tech lead & routing-doing](domains/tech-lead-and-routing.md)

## Infrastructure

- [Guard hooks](infrastructure/guard-hooks.md)
- [Lint & enforcement](infrastructure/lint-and-enforcement.md)
- [Setup & prerequisites](infrastructure/setup-and-prerequisites.md)
- [Tests, evals & releasing](infrastructure/tests-evals-and-releasing.md)

## Plugins

"""
        for plugin_name in sorted(PLUGIN_SKILLS.keys()):
            skills = PLUGIN_SKILLS[plugin_name]
            readme += f"- [`{plugin_name}`](plugins/{plugin_name}.md) ({len(skills)} skills)\n"

        readme += """
## Skills

Every skill is listed under Plugin navigation above, grouped by plugin.

## Agents

"""
        for agent_name in AGENTS:
            readme += f"- [`{agent_name}`](agents/{agent_name}.md)\n"
        
        readme_path = WIKI / lang / "README.md"
        readme_path.write_text(readme, encoding="utf-8")
        print(f"  {lang}/README.md")

if __name__ == "__main__":
    main()
