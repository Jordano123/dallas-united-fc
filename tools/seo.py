#!/usr/bin/env python3
"""Search engine setup for the Dallas United website.

Run it from the website folder:   python3 tools/seo.py .
(or from the folder above:        python3 tools/seo.py site)

It rewrites, in every page:
  - the <title>, the Google description, the link-preview tags (WhatsApp, iMessage, Facebook, X)
  - the "canonical" address (tells Google which address is the real one)
  - the Google club information (structured data: name, logo, city, social accounts)
  - a short plain-text version of the page for search engines that don't run JavaScript
and writes sitemap.xml and robots.txt.

Change the words below, then run it again. It is safe to run as many times as you like.
"""
import html, json, re, sys, datetime, os

SITE = 'https://dallasunitedfc.com'          # the real address once the site is online (no slash at the end)
CLUB = 'Dallas United FC'
EMAIL = 'hello@dallasunitedfc.com'
FOUNDED = '2026'
AREAS = ['Dallas', 'Irving', 'Fort Worth', 'Arlington', 'Plano', 'Garland', 'Grand Prairie', 'Mesquite', 'Richardson', 'Carrollton']
# Only keep the accounts that really exist (same handle everywhere):
SOCIAL = [
    'https://www.instagram.com/dallasunitedfc',
    'https://www.tiktok.com/@dallasunitedfc',
    'https://www.youtube.com/@dallasunitedfc',
    'https://x.com/dallasunitedfc',
    'https://www.facebook.com/dallasunitedfc',
]

NAV = [('index.html', 'Home'), ('news.html', 'News'), ('matches.html', 'Fixtures & results'), ('team.html', 'Squad'),
       ('tryouts.html', 'Soccer tryouts in Dallas'), ('dutv.html', 'DU TV'), ('shop.html', 'Official store'),
       ('story.html', 'Our story'), ('214-club.html', 'The 214 Club'), ('founders.html', 'Founders wall'), ('support.html', 'Support the club'),
       ('volunteer.html', 'Volunteer'), ('partners.html', 'Partner with us'), ('contact.html', 'Contact us'), ('matchday.html', 'Matchday guide'), ('calendar.html', 'Club calendar'), ('faq.html', 'FAQ'), ('press.html', 'Press kit')]

# file: (title for Google  ≤ 60 letters, description ≤ 155 letters, page name for the breadcrumb, index it?, priority, text for engines without JavaScript)
PAGES = {
    'index.html': ('Dallas United FC | Official Website | We Are Dallas',
                   'The official website of Dallas United FC, The Herons. News, fixtures and results, the squad, DU TV, tryouts and the 214 Club. We are Dallas.',
                   'Home', True, '1.0',
                   'Dallas United FC is a new soccer club (football club) from Dallas, Texas, founded in 2026. Follow our fixtures and results, meet the squad, watch highlights on DU TV, sign up for free open tryouts and get the official kit. Built by the city, for the city: players and fans from Dallas, Irving, Fort Worth, Arlington, Plano and all of DFW.'),
    'tryouts.html': ('Soccer Tryouts in Dallas, TX | Dallas United FC',
                     'Free open soccer tryouts in Dallas for players 18 and over. Players from Dallas, Irving, Fort Worth, Arlington and all of DFW welcome. Sign up online.',
                     'Tryouts', True, '0.9',
                     'Dallas United FC holds free open soccer tryouts in Dallas, Texas for players 18 and over. No agent and no fee: sign up online, pick a session and bring your boots. Players from Dallas, Irving, Fort Worth, Arlington, Plano, Garland, Grand Prairie and the whole Dallas–Fort Worth area are welcome.'),
    'matches.html': ('Fixtures & Results | Dallas United FC',
                     'Dallas United FC schedule, scores and results. Every home and away soccer match, with dates, kick-off times and venues.',
                     'Fixtures & results', True, '0.9',
                     'The Dallas United FC schedule: upcoming soccer matches with dates, kick-off times and venues, plus every result and goal scorer.'),
    'team.html': ('Squad & Staff | Dallas United FC',
                  'Meet the Dallas United FC players and coaching staff: positions, numbers and profiles of Dallas’ new soccer team.',
                  'Squad', True, '0.8',
                  'Meet the players and coaching staff of Dallas United FC, the new soccer team from Dallas, Texas.'),
    'news.html': ('Club News | Dallas United FC',
                  'The latest Dallas United FC news: team news, match reports, tryouts, community and club announcements.',
                  'News', True, '0.8',
                  'The latest news from Dallas United FC: team news, match reports, tryouts, community events and club announcements.'),
    'match-centre.html': ('Match Centre: Live Scores | Dallas United FC',
                          'Follow Dallas United FC matches live: score, goals, cards, substitutions and line-ups, updated during the game.',
                          'Match Centre', True, '0.6',
                          'Live Dallas United FC match updates: the score, goals, cards, substitutions and line-ups.'),
    'dutv.html': ('DU TV: Highlights & Full Matches | Dallas United FC',
                  'Watch Dallas United FC on DU TV: match highlights, full replays and behind-the-scenes videos. Free for every fan.',
                  'DU TV', True, '0.7',
                  'DU TV is the video home of Dallas United FC: match highlights, full match replays and behind-the-scenes videos.'),
    'contact.html': ('Contact Us | Dallas United FC',
                     'Contact Dallas United FC: email the club, message us on Instagram or find answers about tryouts, matches and joining the team.',
                     'Contact us', True, '0.5',
                     'Contact Dallas United FC by email or Instagram, and read the most asked questions about tryouts, matches and joining the team.'),
    'story.html': ('Our Story | Dallas United FC',
                   'The story of Dallas United FC: why the club was founded, what the crest means and the colours we play in.',
                   'Our story', True, '0.6',
                   'The story of Dallas United FC: why the club was founded in 2026, what the crest stands for and the navy and gold we play in.'),
    'founders.html': ('Founders: Claim Your Number for $25 | Dallas United FC',
                      'Be one of the first 500 Dallas United FC founders: $25 once, a gold founder card, your name on the Founders Wall and the founders-only shop.',
                      'Founders wall', True, '0.7',
                      'The first 500 Dallas United FC fans get a numbered gold founder card, their name on the Founders Wall and the founders-only shop. $25 once.'),
    '214-club.html': ('The 214 Club: Free Supporters Club | Dallas United FC',
                      'Join the 214 Club, the free official Dallas United FC supporters club. Follow us, get your blue member card.',
                      'The 214 Club', True, '0.7',
                      'The 214 Club is the free official supporters club of Dallas United FC. Follow us on social media, claim your blue member card and get the supporters’ section, fan votes, watch parties and early news.'),
    'founders-shop.html': ('Founders Shop | Dallas United FC',
                           'Founders-only Dallas United FC merch: numbered tees, polo, cap and scarf for the first 500 founders.',
                           'Founders shop', True, '0.5',
                           'Founders-only merch from Dallas United FC: tees with your founder number on the back of the neck, a navy polo, a black cap and a cream scarf.'),
    'shop.html': ('Official Store: Jerseys & Merch | Dallas United FC',
                  'The official Dallas United FC store: home and away jerseys, training wear, scarves, caps and gifts. Shipping across the US.',
                  'Official store', True, '0.7',
                  'The official Dallas United FC store: home, away and third jerseys, training wear, scarves, caps and gifts.'),
    'support.html': ('Support the Club | Dallas United FC',
                     'Support Dallas United FC with a one-time or monthly gift and help build Dallas’ new soccer club.',
                     'Support the club', True, '0.5',
                     'Support Dallas United FC with a one-time or monthly gift.'),
    'volunteer.html': ('Volunteer at a Dallas Soccer Club | Dallas United FC',
                       'Volunteer with Dallas United FC on match days, at youth clinics and in the community across Dallas.',
                       'Volunteer', True, '0.5',
                       'Volunteer with Dallas United FC: match days, youth clinics and community events in Dallas.'),
    'partners.html': ('Sponsor a Dallas Soccer Club | Dallas United FC',
                      'Partner with Dallas United FC. Sponsorship packages for Dallas and DFW businesses: kit, digital, match day and community.',
                      'Partner with us', True, '0.5',
                      'Sponsorship and partnership packages with Dallas United FC for Dallas and DFW businesses.'),
    'ask-the-squad.html': ('Ask the Squad | Dallas United FC',
                           'Send a question to the Dallas United FC players and watch them answer on DU TV.',
                           'Ask the squad', True, '0.4',
                           'Send your question to the Dallas United FC players.'),
    'legal.html': ('Privacy, Terms & Policies | Dallas United FC',
                   'Dallas United FC privacy policy, terms of use, cookies and store policies.',
                   'Legal', True, '0.2',
                   'Dallas United FC privacy policy, terms of use, cookies and store policies.'),
    # private pages: never shown on Google
    'matchday.html': ('Matchday Guide: Where We Play | Dallas United FC',
                      'Going to a Dallas United home game? Where we play, parking, what to bring, the matchday timeline and the kickoff forecast.',
                      'Matchday guide', True, '0.7',
                      'Matchday guide for Dallas United FC home games in Dallas: venue, parking, what to bring and timeline.'),
    'calendar.html': ('Club Calendar | Dallas United FC',
                      'Every Dallas United match, tryout, event and volunteer day on one calendar. Add them to your phone in one tap.',
                      'Club calendar', True, '0.6',
                      'Dallas United FC club calendar: matches, tryouts, events and volunteer days.'),
    'faq.html': ('FAQ | Dallas United FC',
                 'Answers to common questions about Dallas United: tryouts, the 214 Club, volunteering, partnerships and contact.',
                 'FAQ', True, '0.5',
                 'Frequently asked questions about Dallas United FC.'),
    'press.html': ('Press Kit: Logos & Club Info | Dallas United FC',
                   'Dallas United FC crest files, colours, fonts and club information for media and partners.',
                   'Press kit', True, '0.4',
                   'Press kit for Dallas United FC: crest files, colours, fonts and club bio.'),
    'honours.html': ('Honours | Dallas United FC',
                     'Every trophy Dallas United wins, season by season. The shelf starts empty in 2026 and fills up from here.',
                     'Honours', True, '0.4',
                     'Dallas United FC honours: league titles, cups and promotions.'),
    'wallpapers.html': ('Phone Wallpapers | Dallas United FC',
                        'Free Dallas United phone wallpapers in slate and yellow, plus a matchday one with the next fixture.',
                        'Wallpapers', True, '0.3',
                        'Free Dallas United FC phone wallpapers.'),
    'login.html': ('Sign in · Dallas United FC', 'Sign in to My Dallas United.', 'Sign in', False, None, None),
    'account.html': ('My Dallas United', 'Your Dallas United fan account.', 'My account', False, None, None),
    '404.html': ('Page not found · Dallas United FC', 'This page does not exist.', 'Not found', False, None, None),
}

def url(f):
    return SITE + '/' if f == 'index.html' else f'{SITE}/{f}'

def esc(s):
    return html.escape(s, quote=True)

def ld(obj):
    return '<script type="application/ld+json">' + json.dumps(obj, ensure_ascii=False, separators=(',', ':')).replace('</', '<\\/') + '</script>'

TEAM = {
    '@type': 'SportsTeam', '@id': SITE + '/#club', 'name': CLUB,
    'alternateName': ['Dallas United', 'Dallas United Football Club', 'Dallas United Soccer Club', 'DUFC'],
    'sport': 'Soccer', 'url': SITE + '/', 'logo': SITE + '/assets/brand/icon-512.png', 'image': SITE + '/assets/brand/share.jpg',
    'description': 'Dallas United FC is a soccer club from Dallas, Texas, founded in ' + FOUNDED + '.',
    'foundingDate': FOUNDED, 'email': EMAIL,
    'location': {'@type': 'Place', 'address': {'@type': 'PostalAddress', 'addressLocality': 'Dallas', 'addressRegion': 'TX', 'addressCountry': 'US'}},
    'areaServed': [{'@type': 'City', 'name': a + ', TX'} for a in AREAS],
    'sameAs': SOCIAL,
}

ROOT = '.'
def share(f):
    # each page gets its own preview picture (assets/share/<page>.jpg, made by tools/share_images.py); falls back to the club one
    stem = f[:-5]
    return f'{SITE}/assets/share/{stem}.jpg' if os.path.exists(os.path.join(ROOT, 'assets', 'share', stem + '.jpg')) else f'{SITE}/assets/brand/share.jpg'

def head_block(f):
    title, desc, crumb, index, _, _ = PAGES[f]
    lines = [
        f'<title>{esc(title)}</title>',
        f'<meta name="description" content="{esc(desc)}">',
        '<meta name="robots" content="' + ('index, follow, max-image-preview:large' if index else 'noindex, follow') + '">',
    ]
    if index:
        lines.append(f'<link rel="canonical" href="{url(f)}">')
    lines += [
        '<meta name="theme-color" content="#0C0E11">',
        # browser-tab icon and home-screen icon: same on every page (change ?v= when the icon changes so browsers load the new one)
        '<link rel="icon" href="assets/brand/favicon.svg?v=5" type="image/svg+xml">', '<link rel="icon" href="assets/brand/favicon-32.png?v=5" sizes="32x32">',
        '<link rel="icon" href="favicon.ico?v=5" sizes="48x48">', '<link rel="apple-touch-icon" href="assets/brand/apple-touch-icon.png?v=5">',
        '<meta name="geo.region" content="US-TX"><meta name="geo.placename" content="Dallas">',
        '<!-- link previews (WhatsApp, iMessage, Facebook, X) -->',
        '<meta property="og:type" content="website">',
        f'<meta property="og:site_name" content="{CLUB}">',
        '<meta property="og:locale" content="en_US">',
        f'<meta property="og:title" content="{esc(title)}">',
        f'<meta property="og:description" content="{esc(desc)}">',
        f'<meta property="og:url" content="{url(f)}">',
        f'<meta property="og:image" content="{share(f)}">',
        '<meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">',
        f'<meta property="og:image:alt" content="{esc(crumb)} · {CLUB}">',
        '<meta name="twitter:card" content="summary_large_image">',
        '<meta name="twitter:site" content="@dallasunitedfc">',
        f'<meta name="twitter:title" content="{esc(title)}">',
        f'<meta name="twitter:description" content="{esc(desc)}">',
        f'<meta name="twitter:image" content="{share(f)}">',
    ]
    if index:
        graph = [TEAM] if f == 'index.html' else []
        if f == 'index.html':
            graph.append({'@type': 'WebSite', '@id': SITE + '/#website', 'name': CLUB, 'alternateName': ['Dallas United', 'DUFC'], 'url': SITE + '/', 'publisher': {'@id': SITE + '/#club'}, 'inLanguage': 'en-US'})
        else:
            graph.append({'@type': 'WebPage', 'name': title, 'url': url(f), 'description': desc, 'isPartOf': {'@id': SITE + '/#website'}, 'about': {'@id': SITE + '/#club'}})
            graph.append({'@type': 'BreadcrumbList', 'itemListElement': [
                {'@type': 'ListItem', 'position': 1, 'name': CLUB, 'item': SITE + '/'},
                {'@type': 'ListItem', 'position': 2, 'name': crumb, 'item': url(f)}]})
        lines.append(ld({'@context': 'https://schema.org', '@graph': graph}))
    # 'du-first' shows the crest intro once per visit: when someone opens the website (not on every page or reload) (assets/js/ui.js > DU.intro); it removes itself after 4 seconds no matter what
    lines.append("<script>document.documentElement.classList.add('js');try{var tq=location.search.match(/[?&]theme=(blue|official)/);if(tq)localStorage.setItem('du.theme',tq[1]);if((window.DU_DEFAULT_THEME||'official')==='blue'&&!localStorage.getItem('du.theme'))localStorage.setItem('du.theme','blue');if(localStorage.getItem('du.theme')==='blue')document.documentElement.classList.add('th-blue')}catch(e){}try{var seen=sessionStorage.getItem('du.seen');sessionStorage.setItem('du.seen','1');if(!seen&&!localStorage.getItem('du.nointro')&&!matchMedia('(prefers-reduced-motion: reduce)').matches){document.documentElement.classList.add('du-first');setTimeout(function(){document.documentElement.classList.remove('du-first')},4600)}}catch(e){}</script>")
    return '<!-- seo:start (made by tools/seo.py) -->\n  ' + '\n  '.join(lines) + '\n  <!-- seo:end -->'

def body_block(f):
    title, desc, crumb, index, _, text = PAGES[f]
    if not text:
        return '<main id="main"></main>'
    links = ''.join(f'<li><a href="{h}">{esc(n)}</a></li>' for h, n in NAV if h != f)
    h1 = CLUB if f == 'index.html' else f'{crumb} · {CLUB}'
    return ('<main id="main"><div class="seo-fallback container">'
            f'<h1>{esc(h1)}</h1><p>{esc(text)}</p>'
            f'<p>Dallas United FC · Dallas, Texas · <a href="mailto:{EMAIL}">{EMAIL}</a></p>'
            f'<nav aria-label="Pages"><ul>{links}</ul></nav></div></main>')

def run(root):
    global ROOT
    ROOT = root
    today = datetime.date.today().isoformat()
    for f in PAGES:
        p = os.path.join(root, f)
        if not os.path.exists(p):
            print('skip (missing):', f); continue
        s = open(p, encoding='utf-8').read()
        block = head_block(f)
        if '<!-- seo:start' in s:
            s = re.sub(r'<!-- seo:start.*?<!-- seo:end -->', lambda m: block, s, flags=re.S)
        else:
            # first run: replace the old title ... twitter:card lines
            s, n = re.subn(r'<title>.*?<meta name="twitter:card"[^>]*>', lambda m: block, s, flags=re.S)
            if not n:
                s = s.replace('</head>', '  ' + block + '\n</head>', 1)
        s = re.sub(r'<main id="main">.*?</main>', lambda m: body_block(f), s, flags=re.S)
        s = re.sub(r'\s*<noscript><p style="padding:24px">Please turn on JavaScript[^<]*</p></noscript>', '', s)
        open(p, 'w', encoding='utf-8').write(s)
    # admin: never on Google
    ap = os.path.join(root, 'admin.html')
    if os.path.exists(ap):
        s = open(ap, encoding='utf-8').read()
        if 'name="robots"' not in s:
            s = s.replace('<head>', '<head>\n  <meta name="robots" content="noindex, nofollow">', 1)
            open(ap, 'w', encoding='utf-8').write(s)
    sm = ['<?xml version="1.0" encoding="UTF-8"?>', '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">']
    for f, v in PAGES.items():
        if v[3]:
            sm.append(f'  <url><loc>{url(f)}</loc><lastmod>{today}</lastmod><priority>{v[4]}</priority></url>')
    sm.append('</urlset>')
    open(os.path.join(root, 'sitemap.xml'), 'w').write('\n'.join(sm) + '\n')
    open(os.path.join(root, 'robots.txt'), 'w').write(f'User-agent: *\nAllow: /\n\nSitemap: {SITE}/sitemap.xml\n')
    print('SEO updated:', len(PAGES), 'pages, sitemap.xml, robots.txt')

if __name__ == '__main__':
    run(sys.argv[1] if len(sys.argv) > 1 else '.')
