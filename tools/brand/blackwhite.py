"""Turn the yellow accents of ORDERGY screens into the black & white identity (Dec 2026).
- strong yellow backgrounds -> #111 with white text in the same rule
- yellow text / borders / icons -> #111
- pale yellow tints -> light grey #F3F4F5
- dark gold text -> #3A3F44
usage: python3 blackwhite.py file...   (edits files in place, prints a summary)"""
import re, sys, colorsys
HEX = re.compile(r'#[0-9a-fA-F]{6}\b|#[0-9a-fA-F]{3}\b|rgba?\(\s*\d+\s*,\s*\d+\s*,\s*\d+\s*(?:,\s*[0-9.]+\s*)?\)')
DARK_TEXT = re.compile(r'(color\s*:\s*)(#111111|#111|#000000|#000|#171200|#1a1a1a|#16191c|#222222|#222|black)\b', re.I)
def parse(c):
    if c.startswith('#'):
        h = c[1:]
        if len(h) == 3: h = ''.join(x*2 for x in h)
        return [int(h[i:i+2], 16) for i in (0, 2, 4)], None
    n = re.findall(r'[0-9.]+', c)
    return [int(n[0]), int(n[1]), int(n[2])], (n[3] if len(n) > 3 else None)
def kind(c):
    (r, g, b), a = parse(c)
    H, S, V = colorsys.rgb_to_hsv(r/255, g/255, b/255)
    if not (0.08 <= H <= 0.16 and S >= 0.25 and V >= 0.5): return None
    if V >= 0.9 and S < 0.45: return 'tint'
    if V >= 0.8: return 'main'
    return 'dark'
def group(s, i):
    a = max(s.rfind('{', 0, i), s.rfind('"', 0, i), s.rfind("'", 0, i))
    ch = s[a] if a >= 0 else '{'
    close = '}' if ch == '{' else ch
    b = s.find(close, i)
    return a + 1, (b if b >= 0 else len(s))
def prop(s, a, i):
    seg = s[a:i]
    k = max(seg.rfind(';'), seg.rfind('{'))
    seg = seg[k+1:]
    m = re.search(r'([a-zA-Z-]+)\s*:[^:]*$', seg)
    if m: return m.group(1).lower()
    m = re.search(r'([a-zA-Z]+)\s*=\s*$', seg.strip())
    return (m.group(1).lower() if m else '')
def run(path):
    s = open(path, encoding='utf-8').read()
    out, last, n, groups = [], 0, 0, []
    for m in HEX.finditer(s):
        c = m.group(0); k = kind(c)
        if not k: continue
        a, b = group(s, m.start()); p = prop(s, a, m.start())
        (r, g, bb), alpha = parse(c)
        if 'shadow' in p:
            new = 'rgba(17,17,17,%s)' % (alpha if alpha else '0.18')
        elif alpha is not None:
            new = 'rgba(17,17,17,%s)' % alpha if k != 'tint' else 'rgba(243,244,245,%s)' % alpha
        elif k == 'tint':
            new = '#F3F4F5'
        elif p.startswith('background') or p in ('fillstyle',):
            new = '#111'
            if p.startswith('background'): groups.append((a, b))
        elif k == 'dark' and p in ('color', ''):
            new = '#3A3F44'
        else:
            new = '#111'
        out.append(s[last:m.start()]); out.append(new); last = m.end(); n += 1
    out.append(s[last:]); s2 = ''.join(out)
    # second pass: groups that got a black background need light text (positions shift, so redo by search)
    fixed = 0
    def fix_block(t):
        nonlocal fixed
        if not re.search(r'background(?:-color)?\s*:\s*[^;"\'}]*#111\b', t): return t
        t2, k = DARK_TEXT.subn(lambda mm: mm.group(1) + '#fff', t)
        if k == 0 and '{' not in t and re.search(r'background(?:-color)?\s*:\s*#111\b', t) and not re.search(r'(?<![-\w])color\s*:', t):
            pass
        fixed += k
        return t2
    s3 = re.sub(r'\{[^{}]*\}', lambda mm: fix_block(mm.group(0)), s2)
    s3 = re.sub(r'style="[^"]*"', lambda mm: fix_block(mm.group(0)), s3)
    open(path, 'w', encoding='utf-8').write(s3)
    print(path, 'colors changed', n, 'text flipped to white', fixed)
for p in sys.argv[1:]: run(p)

def add_light_text(path):
    """Rules with a black background and no text colour get white text, so icons drawn
    with currentColor stay visible on the new black buttons."""
    s = open(path, encoding='utf-8').read(); n = 0
    def blk(m):
        nonlocal n
        t = m.group(0)
        if re.search(r'background(?:-color)?\s*:\s*#111(?:111)?\s*(?:!important)?\s*[;}]', t) and not re.search(r'(?<![-\w])color\s*:', t):
            n += 1
            return t[:-1].rstrip(';') + ';color:#fff}'
        return t
    s = re.sub(r'\{[^{}]*\}', blk, s)
    open(path, 'w', encoding='utf-8').write(s); print(path, 'white text added', n)

def fix_icons(path):
    """An icon rule like '.x svg{stroke:#111}' under a '.x{background:#111}' rule becomes white."""
    s = open(path, encoding='utf-8').read()
    dark = set()
    for m in re.finditer(r'([^{}]+)\{([^{}]*)\}', s):
        if re.search(r'background(?:-color)?\s*:\s*#111(?:111)?\b', m.group(2)):
            for sel in m.group(1).split(','):
                dark.add(re.sub(r'\s+', ' ', sel.strip().split('>')[-1].strip() if False else sel.strip()))
    n = 0
    def rule(m):
        nonlocal n
        sels, body = m.group(1), m.group(2)
        if not re.search(r'(stroke|fill)\s*:\s*(#111(?:111)?|#000|currentColor)', body): return m.group(0)
        hit = False
        for sel in sels.split(','):
            sel = re.sub(r'\s+', ' ', sel.strip())
            parent = re.sub(r'\s*(svg|svg \*|svg path|path|i)$', '', sel)
            if parent != sel and parent in dark: hit = True
        if not hit: return m.group(0)
        n += 1
        return sels + '{' + re.sub(r'((?:stroke|fill)\s*:\s*)(#111(?:111)?|#000)\b', r'\1#fff', body) + '}'
    s = re.sub(r'([^{}]+)\{([^{}]*)\}', rule, s)
    open(path, 'w', encoding='utf-8').write(s); print(path, 'icons made white', n)
