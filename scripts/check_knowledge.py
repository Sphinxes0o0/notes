"""Validate the Markdown knowledge base and its publication boundary."""
import argparse
from pathlib import Path
import re

root = Path(__file__).resolve().parents[1]
parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument('--dist', action='store_true')
args = parser.parse_args()
dist = root / '.vitepress/dist'
pages = set((root / 'knowledge').rglob('*.md')) | set(root.glob('*/reference/**/*.md'))
errors = []
if not (root / 'knowledge/index.md').exists():
    errors.append('Missing knowledge index')
if args.dist:
    for name in ('raw', 'wiki'):
        if (dist / name).exists():
            errors.append(f'Unexpected published archive: {name}')
for page in sorted(pages):
    rel = page.relative_to(root)
    if args.dist and not (dist / rel.with_suffix('.html')).exists():
        errors.append(f'Missing built page: {rel}')
    text = page.read_text(encoding='utf-8').split('\n---\n', 1)[-1]
    prose = re.sub(r'^ *```.*?^ *``` *$|`[^`\n]*`', '', text, flags=re.S | re.M)
    if re.search(r'\[\[[^\]\n]+\]\]', prose) or re.search(r'^```dataview', text, re.M):
        errors.append(f'Check non-standard Markdown: {rel}')
    if re.search(r'\]\((?:\.\.?/)*raw/', prose):
        errors.append(f'Archive link in published content: {rel}')
print(f'{len(pages)} knowledge pages, {len(errors)} errors')
for error in errors:
    print(error)
raise SystemExit(bool(errors))
