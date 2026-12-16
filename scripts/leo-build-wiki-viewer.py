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
            "loading": "Loading…",
            "loadingDiagram": "Loading diagram…",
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
            "loading": "Caricamento…",
            "loadingDiagram": "Caricamento del diagramma…",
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

    # Replace the embedded JSON block
    pages_json = json.dumps(pages, ensure_ascii=False, separators=(",", ":"))
    lang_config_json = json.dumps(lang_config, ensure_ascii=False, separators=(",", ":"))

    # Replace the JSON block between <script type="application/json" id="wiki-pages"> and </script>
    json_pattern = re.compile(
        r'<script type="application/json" id="wiki-pages">.*?</script>',
        re.DOTALL,
    )
    new_json_block = f'<script type="application/json" id="wiki-pages">{pages_json}</script>'
    template = json_pattern.sub(new_json_block, template)

    # Replace the LANG_CONFIG line
    lc_pattern = re.compile(r'const LANG_CONFIG = \{.*?\};', re.DOTALL)
    new_lc = f'const LANG_CONFIG = {lang_config_json};'
    template = lc_pattern.sub(new_lc, template)

    output_path = WIKI / lang / "index.html"
    output_path.write_text(template, encoding="utf-8")
    print(f"  Built {lang}/index.html with {len(pages)} pages")


def main():
    for lang in ["en", "it"]:
        build_index(lang)
    print("Done building wiki viewers.")


if __name__ == "__main__":
    main()
