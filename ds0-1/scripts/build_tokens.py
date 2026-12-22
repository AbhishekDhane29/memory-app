#!/usr/bin/env python3
"""Write references/tokens.json into the :root block of assets/ds0.1.css.
  build_tokens.py          update the CSS
  build_tokens.py --check  exit 1 if CSS and tokens differ, or if a component rule uses a raw color
"""
import json, re, sys, pathlib
root = pathlib.Path(__file__).resolve().parent.parent
data = json.loads((root / 'references/tokens.json').read_text())
css_path = root / 'assets/ds0.1.css'
css = css_path.read_text()
START, END = '/* tokens:start (generated from tokens.json) */', '/* tokens:end */'
lines = [':root{']
for level in ('primitive', 'semantic', 'component'):
    lines.append(f'/* {level} */')
    for name, tok in data[level].items():
        v = str(tok['$value'])
        m = re.fullmatch(r'\{(\w+)\.([\w-]+)\}', v)
        if m:
            if m[2] not in data[m[1]]: sys.exit(f'{name} points at missing token {v}')
            v = f'var(--{m[2]})'
        lines.append(f'--{name}:{v};')
block = START + '\n' + '\n'.join(lines) + '\n}\n' + END
before, rest = css.split(START); _, after = rest.split(END)
new = before + block + after
if '--check' in sys.argv:
    bad = re.findall(r'#[0-9a-fA-F]{3,8}\b|rgba?\([^)]*\)', after)
    known = set(re.findall(r'--([\w-]+):', block))
    unknown = sorted(set(re.findall(r'var\(--([\w-]+)', after)) - known)
    if new != css: print('FAIL css is out of date: run build_tokens.py')
    if bad: print('FAIL raw colors in component rules:', bad)
    if unknown: print('FAIL unknown tokens:', unknown)
    sys.exit(1 if (new != css or bad or unknown) else print('PASS tokens and css match'))
css_path.write_text(new); print('css updated')
