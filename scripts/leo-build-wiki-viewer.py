#!/usr/bin/env python3
"""Build the wiki from raw sources.

Usage:
    python3 scripts/leo-build-wiki-viewer.py <wiki_dir> <lang>

Reads markdown from docs/raw_sources/ and writes:
    <wiki_dir>/<lang>/README.md          - index page
    <wiki_dir>/<lang>/concepts/*.md      - concept pages
    <wiki_dir>/<lang>/domains/*.md       - domain pages
    <wiki_dir>/<lang>/infrastructure/*.md - infrastructure pages
    <wiki_dir>/<lang>/index.html         - viewer that opens from disk
"""

import json
import os
import re
import sys
from pathlib import Path

RAW_SOURCES = Path("docs/raw_sources")
WIKI_DIR = Path("docs/wiki")

# Mapping: raw source filename -> (wiki subfolder, wiki filename)
# Wiki subfolders: concepts, domains, infrastructure
PAGE_MAP = {
    # Concepts
    "layout.md": ("concepts", "layout.md"),
    "repo-values.md": ("concepts", "how-the-repo-evolved.md"),
    "visual-design.md": ("concepts", "visual-design.md"),
    "skills.md": ("concepts", "skills.md"),
    "skills-by-intent.md": ("concepts", "skills-by-intent.md"),
    # Infrastructure
    "enforcement.md": ("infrastructure", "lint-and-enforcement.md"),
    "harness-mapping.md": ("infrastructure", "setup-and-prerequisites.md"),
    "adapters.md": ("infrastructure", "guard-hooks.md"),
    "settings.md": ("infrastructure", "tests-evals-and-releasing.md"),
    # Domains
    "communication.md": ("domains", "tech-lead-and-routing.md"),
    "companions.md": ("domains", "product-team.md"),
    "plan-plugin-subfolder.md": ("domains", "platform-and-release.md"),
    "plugin-reorganization-plan.md": ("domains", "product-ops.md"),
    "role-mismatch-audit-plan.md": ("domains", "quality-and-security.md"),
    "skill-use-case-gap-analysis.md": ("domains", "devex.md"),
}


def slugify(name: str) -> str:
    return name.replace(".md", "")


def read_raw(filename: str) -> str:
    path = RAW_SOURCES / filename
    if path.exists():
        return path.read_text(encoding="utf-8")
    return f"# {slugify(filename)}\n\nSource `{filename}` not found in `docs/raw_sources/`.\n"


def build_markdown_page(lang: str, folder: str, wiki_name: str, source_file: str) -> str:
    """Build a wiki page from a raw source file."""
    content = read_raw(source_file)
    title = wiki_name.replace(".md", "").replace("-", " ").title()
    
    # Add a Mermaid chart placeholder if none exists
    if "```mermaid" not in content:
        chart = f"""```mermaid
flowchart TB
    A["{title}"]:::main
    B["Raw source: {source_file}"]:::support
    A --> B

    classDef main fill:#e3f2fd,stroke:#1565c0,stroke-width:2px
    classDef support fill:#fff3e0,stroke:#ef6c00,stroke-width:2px
```

"""
        content = chart + content
    
    return content


def write_page(lang: str, folder: str, wiki_name: str, source_file: str):
    """Write a single wiki page."""
    wiki_path = WIKI_DIR / lang / folder / wiki_name
    wiki_path.parent.mkdir(parents=True, exist_ok=True)
    content = build_markdown_page(lang, folder, wiki_name, source_file)
    wiki_path.write_text(content, encoding="utf-8")
    return wiki_path


def build_index(lang: str, pages: list[tuple[str, str, str]]):
    """Build README.md index page for a language."""
    lines = [
        "# Wiki index",
        "",
        "The wiki explains the repository: its plugins, skills, agents, and "
        "how they fit together. Start with the concept pages, then browse "
        "domains and infrastructure.",
        "",
        "## First three pages",
        "",
    ]
    
    # Order: concepts first, then domains, then infrastructure
    ordered = sorted(pages, key=lambda p: (p[0], p[2]))
    
    for folder, wiki_name, source_file in ordered[:3]:
        title = wiki_name.replace(".md", "").replace("-", " ").title()
        lines.append(f"- **{title}** — `{folder}/{wiki_name}`")
    
    lines.append("")
    lines.append("## Complete reading order")
    lines.append("")
    
    current_folder = None
    for folder, wiki_name, source_file in ordered:
        if folder != current_folder:
            current_folder = folder
            lines.append(f"\n### {folder.title()}")
            lines.append("")
        title = wiki_name.replace(".md", "").replace("-", " ").title()
        lines.append(f"- [{title}]({folder}/{wiki_name})")
    
    lines.append("")
    lines.append("--")
    lines.append("")
    lines.append("Wiki language: " + lang)
    
    index_path = WIKI_DIR / lang / "README.md"
    index_path.parent.mkdir(parents=True, exist_ok=True)
    index_path.write_text("\n".join(lines), encoding="utf-8")
    return index_path


def build_viewer(lang: str):
    """Build index.html viewer that renders markdown from disk."""
    html = f"""<!DOCTYPE html>
<html lang="{lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Wiki — {lang.upper()}</title>
<style>
  :root {{ --bg: #ffffff; --fg: #111827; --muted: #6b7280; --border: #e5e7eb; }}
  body {{ font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif; max-width: 768px; margin: 0 auto; padding: 2rem; line-height: 1.6; color: var(--fg); background: var(--bg); }}
  a {{ color: #2563eb; text-decoration: none; }}
  a:hover {{ text-decoration: underline; }}
  h1, h2, h3 {{ margin-top: 1.5rem; }}
  code {{ font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace; background: #f3f4f6; padding: 0.15rem 0.3rem; border-radius: 4px; font-size: 0.9em; }}
  pre {{ background: #f3f4f6; padding: 1rem; border-radius: 6px; overflow-x: auto; }}
  pre code {{ background: transparent; padding: 0; font-size: 0.9em; }}
  blockquote {{ border-left: 3px solid var(--border); margin: 0; padding-left: 1rem; color: var(--muted); }}
  .mermaid {{ margin: 1rem 0; }}
  nav {{ margin-bottom: 2rem; }}
  nav ul {{ list-style: none; padding: 0; }}
  nav li {{ margin: 0.5rem 0; }}
</style>
<script src="https://cdn.jsdelivr.net/npm/mermaid@10/dist/mermaid.min.js"></script>
<script>mermaid.initialize({{ startOnLoad: true, theme: 'default' }});</script>
</head>
<body>
<h1>Wiki — {lang.upper()}</h1>
<nav>
<h2>Pages</h2>
<ul>
  <li><a href="#/README">Index</a></li>
</ul>
</nav>
<main id="content"></main>
<script>
  // Load markdown page based on hash route
  async function loadPage() {{
    const route = window.location.hash.replace('#/', '') || 'README';
    const path = route + '.md';
    try {{
      const response = await fetch(path);
      if (!response.ok) throw new Error('Not found: ' + path);
      const md = await response.text();
      document.getElementById('content').innerHTML = md;
      mermaid.init(undefined, document.getElementById('content'));
    }} catch (e) {{
      document.getElementById('content').innerHTML = '<p>Page not found: ' + path + '</p>';
    }}
  }}
  window.addEventListener('hashchange', loadPage);
  loadPage();
</script>
</body>
</html>"""
    viewer_path = WIKI_DIR / lang / "index.html"
    viewer_path.parent.mkdir(parents=True, exist_ok=True)
    viewer_path.write_text(html, encoding="utf-8")
    return viewer_path


def main():
    if len(sys.argv) < 3:
        print("Usage: python3 scripts/leo-build-wiki-viewer.py <wiki_dir> <lang>")
        sys.exit(1)
    
    lang = sys.argv[2]
    
    # Build all pages from PAGE_MAP
    pages = []
    for source_file, (folder, wiki_name) in PAGE_MAP.items():
        wiki_path = write_page(lang, folder, wiki_name, source_file)
        pages.append((folder, wiki_name, source_file))
        print(f"  {lang}/{folder}/{wiki_name} <- docs/raw_sources/{source_file}")
    
    # Build index
    index_path = build_index(lang, pages)
    print(f"  {lang}/README.md")
    
    # Build viewer
    viewer_path = build_viewer(lang)
    print(f"  {lang}/index.html")
    
    print(f"\nWiki built for {lang}: {len(pages)} pages + index + viewer")


if __name__ == "__main__":
    main()
