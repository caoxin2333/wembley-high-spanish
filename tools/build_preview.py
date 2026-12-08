#!/usr/bin/env python3
"""Bundle the modular Wembley High Spanish app into a single self-contained HTML file for instant preview."""
from pathlib import Path
import re
import sys

ROOT = Path(__file__).resolve().parents[1]
OUT_PATH = Path(sys.argv[1]) if len(sys.argv) > 1 else ROOT / 'dist/wembley-high-spanish-standalone.html'

html = (ROOT / 'index.html').read_text(encoding='utf-8')
css = (ROOT / 'css/styles.css').read_text(encoding='utf-8')
html = html.replace('<link rel="stylesheet" href="css/styles.css" />', f'<style>\n{css}\n</style>')

def inline_script(match):
    src = match.group(1)
    js_text = (ROOT / src).read_text(encoding='utf-8').replace('</script>', '<\\/script>')
    return f'<script>\n{js_text}\n</script>'

html = re.sub(r'<script src="([^"]+)"></script>', inline_script, html)
OUT_PATH.parent.mkdir(parents=True, exist_ok=True)
OUT_PATH.write_text(html, encoding='utf-8')
print(f'Bundled standalone preview ({len(html):,} bytes) -> {OUT_PATH}')
