# Builds assets/css/theme-blue.css: every colour rule of the site, re-coloured for the Trinity-blue try-out, scoped under html.th-blue
import re, sys, colorsys
FILES = ['site.css', 'topbar.css', 'theme-dark.css', 'system.css', 'home-hero.css']
BLUE = '#2F7FC1'; DEEP = '#2667A0'; SLATE = '#44596B'; SLATE2 = '#3A4D5E'; YEL = '#F2C230'
TINT = 'rgba(255,255,255,.07)'; LINE = 'rgba(255,255,255,.2)'; MUTED = 'rgba(255,255,255,.78)'
KEEP_SEL = re.compile(r'btn|button|\bbutton\b|input|select|textarea|cookie|chip|pill|badge|\.ic\b|v2-ic|tag|flag|nb-btn|toggle|switch|kbd|code|pre|qr|wallet|mcard|acc-|au-|admin|adm-|\.ad-|cal-|dp-|pk2-|wp2-|press|shop|cart|prod|founder|soon|pop|modal|toast|lb-|pv2-|vid|video|iframe|map', re.I)
def hex2rgb(h):
    h = h.lstrip('#')
    if len(h) == 3: h = ''.join(c*2 for c in h)
    return tuple(int(h[i:i+2], 16) for i in (0, 2, 4))
def lum(rgb):
    r, g, b = [x/255 for x in rgb]; return 0.2126*r + 0.7152*g + 0.0722*b
def kind(h):
    rgb = hex2rgb(h); L = lum(rgb); r, g, b = rgb
    if h.upper() in ('#F2C230', '#FFE08A', '#D7263D', '#D93A3A', '#E0A800'): return 'accent'
    if abs(r-0x2F) < 12 and abs(g-0x7F) < 14 and abs(b-0xC1) < 14: return 'blue'
    if abs(r-0x44) < 6 and abs(g-0x59) < 6 and abs(b-0x6B) < 6: return 'slate'
    sat = colorsys.rgb_to_hsv(r/255, g/255, b/255)[1]
    if sat > 0.45 and L > .2: return 'accent'
    if L >= .82: return 'light'
    if L >= .5: return 'mid'
    if L < .06: return 'dark'
    if L < .16: return 'panel'
    return 'muteddark'
HEX = re.compile(r'#[0-9a-fA-F]{6}\b|#[0-9a-fA-F]{3}\b')
def map_bg(h, keep):
    k = kind(h)
    if k == 'dark': return BLUE
    if k == 'panel': return SLATE
    if k == 'muteddark': return SLATE2
    if k == 'light': return h if keep else TINT
    if k == 'blue': return SLATE
    return h
def map_fg(h, keep, yellowbg):
    k = kind(h)
    if keep or yellowbg: return h
    if k in ('dark', 'panel'): return '#fff'
    if k in ('muteddark', 'slate'): return MUTED
    if k == 'mid': return MUTED
    if k == 'blue': return '#fff'
    return h
def map_border(h, keep):
    k = kind(h)
    if k in ('light', 'mid', 'dark', 'panel', 'muteddark', 'slate'): return h if (keep and k == 'light') else LINE
    if k == 'blue': return 'rgba(255,255,255,.55)'
    return h
BGP = ('background', 'background-color', 'background-image')
FGP = ('color', 'fill', '-webkit-text-fill-color', 'caret-color', 'text-decoration-color')
BDP = ('border', 'border-color', 'border-top', 'border-bottom', 'border-left', 'border-right', 'border-top-color', 'border-bottom-color', 'border-left-color', 'border-right-color', 'outline', 'outline-color', 'stroke', 'column-rule')
def decls(body):
    out = []
    for part in re.split(r';(?![^(]*\))', body):
        if ':' not in part: continue
        p, v = part.split(':', 1); out.append((p.strip().lower(), v.strip()))
    return out
def conv_rule(sel, body):
    if '@' in sel or 'th-blue' in sel or re.search(r'\bfrom\b|\bto\b|^\d+%', sel): return None
    keep = bool(KEEP_SEL.search(sel))
    ds = decls(body); yellowbg = any(p in BGP and re.search(r'#F2C230|#FFE08A', v, re.I) for p, v in ds)
    res = []
    for p, v in ds:
        if not HEX.search(v) and not re.search(r'rgba?\(\s*(12|15|26|8|20)\s*,\s*(14|18|29|9|23)\s*,\s*(17|21|34|11|27)', v): continue
        if p in BGP:
            if 'url(' in v: continue
            nv = HEX.sub(lambda m: map_bg(m.group(0), keep), v)
        elif p in FGP: nv = HEX.sub(lambda m: map_fg(m.group(0), keep, yellowbg), v)
        elif p in BDP or p.startswith('border'): nv = HEX.sub(lambda m: map_border(m.group(0), keep), v)
        else: continue
        if nv != v: res.append(f'{p}: {nv}')
    if not res: return None
    sels = []
    for s in re.split(r',(?![^(]*\))', sel):
        s = s.strip()
        if not s: continue
        if s.startswith('html'): s = re.sub(r'^html', 'html.th-blue', s, 1)
        else: s = 'html.th-blue ' + s
        sels.append(s)
    return ', '.join(sels) + ' { ' + '; '.join(res) + ' }'
def walk(css, media, out):
    i = 0
    while True:
        j = css.find('{', i)
        if j < 0: break
        pre = css[i:j].strip(); d = 1; k = j + 1
        while d and k < len(css):
            if css[k] == '{': d += 1
            elif css[k] == '}': d -= 1
            k += 1
        body = css[j+1:k-1]
        if pre.startswith('@media') or pre.startswith('@supports'): walk(body, pre, out)
        elif not pre.startswith('@'):
            r = conv_rule(pre, body)
            if r: out.append(f'{media} {{ {r} }}' if media else r)
        i = k
out = []
for f in FILES:
    css = re.sub(r'/\*.*?\*/', '', open(f'assets/css/{f}').read(), flags=re.S); walk(css, None, out)
open('assets/css/theme-blue.css', 'w').write('/* AUTO-BUILT by tools/blue.py — Trinity blue try-out. Do not edit by hand; edit theme-blue-extra.css instead. */\n' + '\n'.join(out) + '\n')
print(len(out), 'rules')
