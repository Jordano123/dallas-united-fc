#!/usr/bin/env python3
"""Makes the link-preview picture (1200 x 630) for each page: assets/share/<page>.jpg

Run it from the website folder:   python3 tools/share_images.py .
Then run tools/seo.py so every page points to its own picture.
Needs Python with Pillow (pip install pillow). Uses rsvg-convert for the crest if it is installed,
otherwise the app icon.
"""
import os, subprocess, sys, tempfile
from PIL import Image, ImageDraw, ImageFont

ROOT = sys.argv[1] if len(sys.argv) > 1 else '.'
HERE = os.path.dirname(os.path.abspath(__file__))
# Put Anton-Regular.ttf (free from Google Fonts) in tools/fonts/ for the club font; otherwise a condensed bold font is used.
FONT = next((f for f in [os.path.join(HERE, 'fonts', 'Anton-Regular.ttf'), '/usr/share/fonts/truetype/dejavu/DejaVuSansCondensed-Bold.ttf',
             '/Library/Fonts/Arial Narrow Bold.ttf', '/System/Library/Fonts/Supplemental/Arial Narrow Bold.ttf', 'C:/Windows/Fonts/ARIALNB.TTF', 'C:/Windows/Fonts/arialbd.ttf']
             if os.path.exists(f)), None)
SLATE, YELLOW, INK, WHITE = (68, 89, 107), (242, 194, 48), (12, 14, 17), (255, 255, 255)
PAGES = {  # page: (small line, big title)
    'index': ('Official website · We are Dallas', 'Dallas United FC'),
    'news': ('Club news', 'Latest DU news'),
    'matches': ('Fixtures, results & table', 'DU 2026/27 fixtures'),
    'match-centre': ('Live scores & reports', 'Match Centre'),
    'team': ('Players & staff', 'DU 2026/27 squad'),
    'dutv': ('Highlights & full matches', 'DU TV'),
    '214-club': ('Official supporters club', 'The 214 Club'),
    'tryouts': ('Open tryouts in Dallas', 'Tryouts'),
    'story': ('Founded 2026', 'Our story'),
    'partners': ('Sponsorship', 'Partner with us'),
    'support': ('Help us get to Season 2', 'Support the club'),
    'volunteer': ('Match days & community', 'Volunteer'),
    'contact': ('Get in touch', 'Contact us'),
    'matchday': ('Where we play · what to bring', 'Matchday guide'),
    'calendar': ('Matches, tryouts & events', 'Club calendar'),
    'faq': ('Questions & answers', 'FAQ'),
    'press': ('Logos & club info', 'Press kit'),
    'wallpapers': ('Free phone wallpapers', 'Wallpapers'),
    'honours': ('Trophies, season by season', 'Honours'),
}

def crest(size):
    svg = os.path.join(ROOT, 'assets', 'brand', 'crest-white.svg')
    try:
        out = os.path.join(tempfile.gettempdir(), 'du-crest.png')
        subprocess.run(['rsvg-convert', '-w', str(size), '-h', str(size), '-o', out, svg], check=True, capture_output=True)
        return Image.open(out).convert('RGBA')
    except Exception:
        return Image.open(os.path.join(ROOT, 'assets', 'brand', 'icon-512.png')).convert('RGBA').resize((size, size))

def wrap(draw, text, font, width):
    words, lines, cur = text.upper().split(), [], ''
    for w in words:
        t = (cur + ' ' + w).strip()
        if draw.textlength(t, font=font) <= width or not cur: cur = t
        else: lines.append(cur); cur = w
    lines.append(cur)
    return lines

def F(size):
    return ImageFont.truetype(FONT, size) if FONT else ImageFont.load_default(size)

def make(stem, kicker, title, mark):
    im = Image.new('RGB', (1200, 630), SLATE)
    d = ImageDraw.Draw(im)
    d.rectangle([760, 0, 1200, 630], fill=(46, 63, 78))
    d.rectangle([0, 618, 1200, 630], fill=YELLOW)
    im.paste(mark, (790, 125), mark)
    k = F(30)
    d.text((64, 80), kicker.upper(), font=k, fill=YELLOW)
    size = 120
    while size > 60:
        f = F(size)
        lines = wrap(d, title, f, 640)
        if len(lines) <= 3 and all(d.textlength(l, font=f) <= 640 for l in lines): break
        size -= 6
    y = 150
    for l in lines:
        d.text((64, y), l, font=f, fill=WHITE); y += int(size * 1.08)
    d.text((64, 540), 'DALLASUNITEDFC.COM', font=F(26), fill=(214, 221, 228))
    out = os.path.join(ROOT, 'assets', 'share', stem + '.jpg')
    im.save(out, quality=86, optimize=True)
    return out

if __name__ == '__main__':
    os.makedirs(os.path.join(ROOT, 'assets', 'share'), exist_ok=True)
    mark = crest(380)
    for stem, (k, t) in PAGES.items():
        if os.path.exists(os.path.join(ROOT, stem + '.html')):
            print('made', make(stem, k, t, mark))
