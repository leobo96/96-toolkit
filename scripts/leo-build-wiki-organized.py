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

# Build plugin → skills mapping
def get_plugin_skills():
    mapping = {}
    for plugin_dir in sorted(PLUGINS_DIR.iterdir()):
        if not plugin_dir.is_dir():
            continue
        skills_dir = plugin_dir / "skills"
        if skills_dir.is_dir():
            skills = sorted([d.name for d in skills_dir.iterdir() if d.is_dir()])
        else:
            skills = []
        mapping[plugin_dir.name] = skills
    return mapping

PLUGIN_SKILLS = get_plugin_skills()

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
        return path.read_text(encoding="utf-8")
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
    ("enforcement.md", "concepts/policy-and-mechanism.md", "Rule to enforcer map", ["leo-infra-administration"]),
    ("visual-design.md", "concepts/visual-design.md", "Visual design", ["leo-domain-visual"]),
    ("skills.md", "concepts/skills.md", "Skills", []),
    ("skills-by-intent.md", "concepts/skills-by-intent.md", "Skills by intent", []),
    ("harness-mapping.md", "concepts/repo-vocabulary.md", "Repo vocabulary", ["leo-infra-administration"]),
    
    # Domains
    ("skill-use-case-gap-analysis.md", "domains/devex.md", "DevEx", ["leo-domain-dev-ex"]),
    ("companions.md", "domains/product-team.md", "Product team", ["leo-domain-product-research"]),
    ("plan-plugin-subfolder.md", "domains/platform-and-release.md", "Platform & release", ["leo-domain-platform"]),
    ("plugin-reorganization-plan.md", "domains/product-ops.md", "Plugin reorganization plan", ["leo-domain-product-research"]),
    ("REORGANIZATION_PROPOSAL.md", "domains/product-ops.md", "Reorganization proposal", ["leo-domain-product-research"]),
    ("role-mismatch-audit-plan.md", "domains/quality-and-security.md", "Quality & security", ["leo-domain-qa", "leo-domain-security"]),
    ("communication.md", "domains/tech-lead-and-routing.md", "Tech lead & routing", ["leo-domain-management"]),
    
    # Infrastructure
    ("adapters.md", "infrastructure/guard-hooks.md", "Guard hooks", ["leo-infra-adapters"]),
    ("settings.md", "infrastructure/tests-evals-and-releasing.md", "Tests, evals & releasing", ["leo-infra-administration"]),
    ("settings.md", "domains/docs-and-shared-skills.md", "Docs & shared skills", ["leo-domain-documentation"]),
    
    # Plugins - each plugin gets its own page with skill navigation
    ("plugins/leo-application.md", "plugins/leo-application.md", "leo-application", ["leo-application"]),
    ("plugins/leo-domain-copywriting.md", "plugins/leo-domain-copywriting.md", "leo-domain-copywriting", ["leo-domain-copywriting"]),
    ("plugins/leo-domain-dev-ex.md", "plugins/leo-domain-dev-ex.md", "leo-domain-dev-ex", ["leo-domain-dev-ex"]),
    ("plugins/leo-domain-documentation.md", "plugins/leo-domain-documentation.md", "leo-domain-documentation", ["leo-domain-documentation"]),
    ("plugins/leo-domain-engineering.md", "plugins/leo-domain-engineering.md", "leo-domain-engineering", ["leo-domain-engineering"]),
    ("plugins/leo-domain-management.md", "plugins/leo-domain-management.md", "leo-domain-management", ["leo-domain-management"]),
    ("plugins/leo-domain-platform.md", "plugins/leo-domain-platform.md", "leo-domain-platform", ["leo-domain-platform"]),
    ("plugins/leo-domain-product.md", "plugins/leo-domain-product.md", "leo-domain-product", ["leo-domain-product"]),
    ("plugins/leo-domain-product-research.md", "plugins/leo-domain-product-research.md", "leo-domain-product-research", ["leo-domain-product-research"]),
    ("plugins/leo-domain-qa.md", "plugins/leo-domain-qa.md", "leo-domain-qa", ["leo-domain-qa"]),
    ("plugins/leo-domain-security.md", "plugins/leo-domain-security.md", "leo-domain-security", ["leo-domain-security"]),
    ("plugins/leo-domain-ui-design.md", "plugins/leo-domain-ui-design.md", "leo-domain-ui-design", ["leo-domain-ui-design"]),
    ("plugins/leo-domain-visual.md", "plugins/leo-domain-visual.md", "leo-domain-visual", ["leo-domain-visual"]),
    ("plugins/leo-infra-adapters.md", "plugins/leo-infra-adapters.md", "leo-infra-adapters", ["leo-infra-adapters"]),
    ("plugins/leo-infra-administration.md", "plugins/leo-infra-administration.md", "leo-infra-administration", ["leo-infra-administration"]),
    ("plugins/leo-infra-guard.md", "plugins/leo-infra-guard.md", "leo-infra-guard", ["leo-infra-guard"]),
    ("plugins/leo-infra-ports.md", "plugins/leo-infra-ports.md", "leo-infra-ports", ["leo-infra-ports"]),
    ("plugins/leo-infra-souls.md", "plugins/leo-infra-souls.md", "leo-infra-souls", ["leo-infra-souls"]),
    ("plugins/leo-common.md", "plugins/leo-common.md", "leo-common", ["leo-common"]),
]

# Add skill pages
skills_raw_dir = RAW / 'skills'
if skills_raw_dir.exists():
    for skill_file in sorted(skills_raw_dir.glob('*.md')):
        skill_name = skill_file.stem
        # Find which plugin this skill belongs to
        skill_plugin = None
        for plugin_name, skills in PLUGIN_SKILLS.items():
            if skill_name in skills:
                skill_plugin = plugin_name
                break
        PAGE_MAP.append(
            (f"skills/{skill_name}.md", f"skills/{skill_name}.md", skill_name, [skill_plugin] if skill_plugin else [])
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
    
    for lang in ["en", "it"]:
        # Write each mapped page
        for wiki_path, page_info in pages.items():
            sections = []
            for raw_file, section_title in page_info["sections"]:
                content = read_raw(raw_file)
                content = strip_existing_navigation(content)
                sections.append((section_title, content))
            
            write_wiki_page(lang, wiki_path, page_info["title"], sections, sorted(page_info["plugins"]))
        
        # Write README index
        readme = """# leo-agent-plugins

This wiki explains the **plugins** that make a coding agent work like a small software house.

Each plugin is a distinct role — product, QA, security, platform, DevEx, and more. The tech lead assigns and routes each request to the right role.

Skills speak in concepts; every repo provides its own values. Guard hooks block the costliest mistakes before they happen.

The wiki is curated from `docs/raw_sources/` and from the skills and agents of the plugins themselves.

## Plugin navigation

"""
        for plugin_name in sorted(PLUGIN_SKILLS.keys()):
            skills = PLUGIN_SKILLS[plugin_name]
            if not skills:
                continue
            readme += f"### `{plugin_name}` ({len(skills)} skill{'s' if len(skills) != 1 else ''})\n"
            readme += ""
            readme += skill_links(skills)
            readme += "\n"
        
        readme += """
## Layers

| Layer | Prefix | Purpose |
|---|---|---|
| Domain | `leo-domain-*` | Core orchestratable skills — atomic capabilities that use cases compose |
| Application | `leo-application` | Use-case workflows that orchestrate domain skills |
| Infra | `leo-infra-*` | Cross-repo adaptation plumbing — adapters, administration, guard, souls |

## Concepts

- [How the repo evolved](concepts/how-the-repo-evolved.md)
- [Org model](concepts/org-model.md)
- [Policy and mechanism](concepts/policy-and-mechanism.md)
- [Repo vocabulary](concepts/repo-vocabulary.md)
- [Visual design](concepts/visual-design.md)
- [Skills](concepts/skills.md)
- [Skills by intent](concepts/skills-by-intent.md)

## Domains

- [DevEx](domains/devex.md)
- [Docs & shared skills](domains/docs-and-shared-skills.md)
- [Platform & release](domains/platform-and-release.md)
- [Product ops](domains/product-ops.md)
- [Product team](domains/product-team.md)
- [Quality & security](domains/quality-and-security.md)
- [Tech lead & routing](domains/tech-lead-and-routing.md)

- [Tests, evals & releasing](infrastructure/tests-evals-and-releasing.md)
- [Tests, evals & releasing](infrastructure/tests-evals-and-releasing.md)

## Plugins

"""
        for plugin_name in sorted(PLUGIN_SKILLS.keys()):
            skills = PLUGIN_SKILLS[plugin_name]
            if not skills:
                continue
            readme += f"- [`{plugin_name}`](plugins/{plugin_name}.md) ({len(skills)} skills)\\n"

        readme += """
## Skills

- [All skills](skills/)

## Agents

- [All agents](agents/)
"""
        
        readme_path = WIKI / lang / "README.md"
        readme_path.write_text(readme, encoding="utf-8")
        print(f"  {lang}/README.md")

if __name__ == "__main__":
    main()
