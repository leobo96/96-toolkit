#!/usr/bin/env python3
"""Rebuild wiki viewer index.html files with embedded markdown content.

Reads all .md files from docs/wiki/<lang>/ and embeds them as JSON
into docs/wiki/<lang>/index.html so the viewer opens from disk.
Uses the existing index.html as a template (preserves CSS, JS, structure).
"""

import json
import re
from pathlib import Path

WIKI = Path("docs/wiki")


def load_template(lang: str) -> str:
    """Load existing index.html as template."""
    path = WIKI / lang / "index.html"
    if not path.exists():
        raise FileNotFoundError(f"No template at {path}")
    return path.read_text(encoding="utf-8")


def collect_pages(lang: str) -> dict:
    """Collect all markdown files from the language wiki folder."""
    pages = {}
    lang_dir = WIKI / lang
    for md_file in sorted(lang_dir.rglob("*.md")):
        rel_path = md_file.relative_to(lang_dir).as_posix()
        content = md_file.read_text(encoding="utf-8")
        pages[rel_path] = content
    return pages


def build_index(lang: str):
    """Build index.html for a language with embedded markdown."""
    template = load_template(lang)
    pages = collect_pages(lang)

    # Build language config
    if lang == "en":
        labels = {
            "contents": "Contents",
            "navLabel": "Wiki contents",
            "pagerLabel": "Previous and next page",
            "loading": "Loading\u2026",
            "loadingDiagram": "Loading diagram\u2026",
            "copy": "Copy",
            "copied": "Copied",
            "selectToCopy": "Select to copy",
            "darkTheme": "Dark theme",
            "lightTheme": "Light theme",
            "language": "Language",
            "previous": "Previous",
            "next": "Next",
            "couldNotLoad": "Could not load",
            "rebuildHint": "Rebuild the viewer with scripts/leo-build-wiki-viewer.py.",
        }
        names = {"en": "English", "it": "Italiano"}
        default = "en"
        alternates = ["it"]
    else:
        labels = {
            "contents": "Indice",
            "navLabel": "Indice del wiki",
            "pagerLabel": "Pagina precedente e successiva",
            "loading": "Caricamento\u2026",
            "loadingDiagram": "Caricamento del diagramma\u2026",
            "copy": "Copia",
            "copied": "Copiato",
            "selectToCopy": "Seleziona per copiare",
            "darkTheme": "Tema scuro",
            "lightTheme": "Tema chiaro",
            "language": "Lingua",
            "previous": "Precedente",
            "next": "Successiva",
            "couldNotLoad": "Impossibile caricare",
            "rebuildHint": "Ricostruisci il visualizzatore con scripts/leo-build-wiki-viewer.py.",
        }
        names = {"en": "English", "it": "Italiano"}
        default = "it"
        alternates = ["en"]

    lang_config = {
        "default": default,
        "alternates": alternates,
        "names": names,
        "labels": labels,
    }

    # json.dumps properly escapes all control characters (\n -> \\n, etc.)
    pages_json = json.dumps(pages, ensure_ascii=False)
    lang_config_json = json.dumps(lang_config, ensure_ascii=False)

    # Use a function as replacement to avoid re.sub() interpreting backslash
    # escapes in the replacement string (e.g. \n would become a newline)
    def replace_json(match):
        return f'<script type="application/json" id="wiki-pages">{pages_json}</script>'

    json_pattern = re.compile(
        r'<script type="application/json" id="wiki-pages">.*?</script>',
        re.DOTALL,
    )
    template, count = json_pattern.subn(replace_json, template)
    if count != 1:
        raise RuntimeError(f"Expected 1 JSON block replacement, got {count}")

    # Replace the LANG_CONFIG line
    lc_pattern = re.compile(r'const LANG_CONFIG = \{.*?\};', re.DOTALL)
    new_lc = f'const LANG_CONFIG = {lang_config_json};'
    template, count2 = lc_pattern.subn(new_lc, template)
    if count2 != 1:
        raise RuntimeError(f"Expected 1 LANG_CONFIG replacement, got {count2}")

    output_path = WIKI / lang / "index.html"
    output_path.write_text(template, encoding="utf-8")
    print(f"  Built {lang}/index.html with {len(pages)} pages")


def main():
    for lang in ["en", "it"]:
        build_index(lang)
    print("Done building wiki viewers.")


if __name__ == "__main__":
    main()
