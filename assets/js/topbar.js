(function () {
  const IC = {
    clip: '<rect width="8" height="4" x="8" y="2" rx="1" ry="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="m9 14 2 2 4-4"/>',
    bag: '<path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/>',
    users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
    play: '<circle cx="12" cy="12" r="10"/><polygon points="10 8 16 12 10 16 10 8"/>',
    dots: '<circle cx="12" cy="12" r="1"/><circle cx="12" cy="5" r="1"/><circle cx="12" cy="19" r="1"/>',
    menu: '<line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="18" y2="18"/>',
    ell: '<circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/><circle cx="5" cy="12" r="1"/>',
    x: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
    up: '<path d="m5 12 7-7 7 7"/><path d="M12 19V5"/>',
    chev: '<path d="m6 9 6 6 6-6"/>',
    mute: '<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="22" x2="16" y1="9" y2="15"/><line x1="16" x2="22" y1="9" y2="15"/>',
    vol: '<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/>',
    user: '<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
    feet: '<path d="M4 16v-2.38C4 11.5 2.97 10.5 3 8c.03-2.72 1.49-6 4.5-6C9.37 2 10 3.8 10 5.5c0 3.11-2 5.66-2 8.68V16a2 2 0 1 1-4 0Z"/><path d="M20 20v-2.38c0-2.12 1.03-3.12 1-5.62-.03-2.72-1.49-6-4.5-6C14.63 6 14 7.8 14 9.5c0 3.11 2 5.66 2 8.68V20a2 2 0 1 0 4 0Z"/><path d="M16 17h4"/><path d="M4 13h4"/>'
  };
  DU.hhIc = (n, c) => `<svg class="hh-i${c ? ` ${c}` : ''}" viewBox="0 0 24 24" aria-hidden="true">${IC[n]}</svg>`;

  DU.railItems = (d) => {
    const on = (k) => DU.on(k, d), tr = DU.tr, ic = DU.hhIc;
    const shopOn = on('shop') && on('shopOpen');
    const items = [];
    if (on('tryouts')) items.push([ic('clip'), tr('nav.tryouts', 'Tryouts'), 'tryouts.html']);
    if (shopOn) items.push([ic('bag'), tr('nav.shop', 'Shop'), 'shop.html']);
    if (on('club214')) items.push([ic('users'), DU.x('nav2.214', '214 Club'), '214-club.html']);
    if (on('dutv')) items.push([ic('play'), tr('nav.dutv', 'DU TV'), 'dutv.html']);
    return items;
  };

  DU.buildDrawer = (d) => {
    if (DU.drawerApi) return DU.drawerApi;
    const on = (k) => DU.on(k, d), tr = DU.tr, esc = DU.esc, ic = DU.hhIc;
    const body = document.body, root = document.documentElement;
    const shopOn = on('shop') && on('shopOpen');
    const st = d.settings || {};
    const rmOn = on('runningMan') && st.runningManUrl;
    const items = DU.railItems(d);
    const socials = DU.socials(d).length ? DU.socialBtns(d, 'hh-soc') : '';
    const sub = (arr) => arr.filter((x) => x);
    const link = (k, href, label) => (on(k) ? [href, label] : null);
    const MENU = [
      { t: tr('hh.team', 'Team'), s: sub([link('team', 'team.html', tr('hh.first', 'First team')), link('team', 'team.html#staff', tr('hh.staff', 'Coaching staff'))]) },
      { t: tr('hh.club', 'Club'), s: sub([link('story', 'story.html', tr('nav.story', 'Our story')), link('founders', 'founders.html', tr('nav.founders', 'Founders wall')), link('partners', 'partners.html', tr('nav.partners', 'Partner with us')), link('story', 'wallpapers.html', DU.x('hh.wall', 'Wallpapers')), link('contact', 'contact.html', tr('hh.contact', 'Contact us'))]) },
      { t: DU.x('hh.league', 'League'), s: sub([link('standings', 'matches.html?tab=standings', DU.x('hh.table', 'Standings')), link('matches', 'matches.html', DU.x('hh.fixtures', 'Fixtures & results')), link('matches', 'matchday.html', DU.x('hh.mdg', 'Matchday guide')), link('matches', 'calendar.html', DU.x('hh.cal', 'Club calendar')), st.leagueUrl ? [st.leagueUrl, st.leagueFull || st.league || 'League', 1] : null]) },
      '-',
      on('tryouts') ? [tr('hh.join', 'Join us'), 'tryouts.html'] : null,
      on('club214') ? [DU.x('nav2.214', '214 Club'), '214-club.html'] : null,
      on('support') ? [tr('nav.support', 'Support the club'), 'support.html'] : null,
      on('volunteer') ? [tr('nav.volunteer', 'Volunteer'), 'volunteer.html'] : null,
      '-',
      on('news') ? [tr('nav.news', 'News'), 'news.html'] : null,
      on('matches') ? [tr('nav.matches', 'Matches'), 'matches.html'] : null,
      on('dutv') ? [tr('nav.dutv', 'DU TV'), 'dutv.html'] : null,
      shopOn ? [DU.x('nav2.store', 'Store'), 'shop.html'] : null,
      rmOn ? [st.runningManName || 'Running Man', st.runningManUrl, 1] : null
    ];
    let mh = '', pendingRule = false, n = 0;
    MENU.forEach((m) => {
      if (m === '-') { if (mh && !pendingRule) { mh += '<hr>'; pendingRule = true; } return; }
      if (!m) return;
      pendingRule = false;
      if (!Array.isArray(m)) {
        if (!m.s.length) return;
        mh += `<button type="button" class="hh-it" aria-expanded="false" data-hh-acc="${n}"><span>${esc(m.t)}</span>${ic('chev')}</button><div class="hh-sub" id="hhSub${n}">${m.s.map(([h, l, x]) => `<a href="${esc(h)}"${x ? ' target="_blank" rel="noopener"' : ''}>${esc(l)}</a>`).join('')}</div>`;
        n += 1;
      } else mh += `<a class="hh-it" href="${esc(m[1])}"${m[2] ? ' target="_blank" rel="noopener"' : ''}>${esc(m[0])}</a>`;
    });
    mh = mh.replace(/(<hr>)+$/, '');
    const veil = document.createElement('div'); veil.className = 'hh-veil';
    const dr = document.createElement('aside'); dr.className = 'hh-drawer'; dr.setAttribute('role', 'dialog'); dr.setAttribute('aria-modal', 'true'); dr.setAttribute('aria-hidden', 'true'); dr.setAttribute('aria-label', tr('nav.menu', 'Menu'));
    dr.innerHTML = `<div class="hh-dh"><button type="button" class="hh-x" data-hh-close aria-label="${esc(tr('nav.close', 'Close'))}">${ic('x')}</button><nav class="hh-dl">${items.map(([i, l, h]) => `<a href="${h}">${esc(l)}</a>`).join('')}</nav></div><div class="hh-srch" role="search"><label class="sr-only" for="hhQ">${esc(DU.x('hh.search', 'Search'))}</label><input id="hhQ" type="search" autocomplete="off" placeholder="${esc(DU.x('hh.searchP', 'Search news, players, matches'))}"><ul class="hh-sres" data-sres hidden></ul></div><div class="hh-db">${mh}</div>${socials ? `<div class="hh-ds">${socials}</div>` : ''}`;
    body.appendChild(veil); body.appendChild(dr);
    (() => {
      const q = DU.$('#hhQ', dr), out = DU.$('[data-sres]', dr), t = DU.t;
      const PAGES = [['news', 'news.html', tr('nav.news', 'News')], ['matches', 'matches.html', DU.x('hh.fixtures', 'Fixtures & results')], ['matches', 'matchday.html', DU.x('hh.mdg', 'Matchday guide')], ['matches', 'calendar.html', DU.x('hh.cal', 'Club calendar')], ['team', 'team.html', tr('hh.first', 'First team')], ['tryouts', 'tryouts.html', DU.x('hh.try', 'Tryouts')], ['club214', '214-club.html', '214 Club'], ['dutv', 'dutv.html', 'DU TV'], ['story', 'story.html', tr('nav.story', 'Our story')], ['partners', 'partners.html', tr('nav.partners', 'Partner with us')], ['support', 'support.html', tr('nav.support', 'Support the club')], ['volunteer', 'volunteer.html', tr('nav.volunteer', 'Volunteer')], ['contact', 'faq.html', 'FAQ'], ['contact', 'press.html', DU.x('v2.fpk', 'Press kit')], ['contact', 'contact.html', tr('hh.contact', 'Contact us')], ['story', 'wallpapers.html', DU.x('hh.wall', 'Wallpapers')]].filter(([k]) => on(k));
      const norm = (s) => String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
      q.addEventListener('input', () => {
        const v = norm(q.value.trim()); if (v.length < 2) { out.hidden = true; out.innerHTML = ''; return; }
        const has = (s) => norm(s).includes(v);
        const res = [
          ...(on('news') ? (d.posts || []).filter((p) => p.status === 'Published' && (has(t(p.title)) || has(t(p.sum)))).slice(0, 5).map((p) => [`news.html?post=${encodeURIComponent(p.id)}`, t(p.title), tr('nav.news', 'News')]) : []),
          ...(on('team') ? (d.people || []).filter((p) => p.visible !== false && has(`${p.first} ${p.last} ${p.pos}`)).slice(0, 5).map((p) => [`team.html?p=${encodeURIComponent(p.id)}`, `${p.first} ${p.last}`, p.group === 'Player' ? `${p.pos}${p.no ? ` · #${p.no}` : ''}` : p.pos]) : []),
          ...(on('matches') ? (d.fixtures || []).filter((f) => has(`${f.opp} ${f.venue}`)).slice(0, 5).map((f) => [on('matchCentre') ? `match-centre.html?id=${encodeURIComponent(f.id)}` : 'matches.html', DU.teams(f).join(' vs '), `${DU.fmtDay(f.date)}${f.status === 'Full time' ? ` · ${f.du}–${f.op}` : ''}`]) : []),
          ...PAGES.filter(([, , l]) => has(l)).slice(0, 4).map(([, h, l]) => [h, l, DU.x('hh.page', 'Page')])
        ];
        out.innerHTML = res.length ? res.map(([h, l, s]) => `<li><a href="${esc(h)}"><b>${esc(l)}</b><small>${esc(s)}</small></a></li>`).join('') : `<li class="hh-snone">${esc(DU.x('hh.noRes', 'No results'))}</li>`;
        out.hidden = false;
      });
    })();
    const api = { el: dr, veil, socials, items, extraLock: () => false };
    api.sync = () => { const solo = !!(DU.$('#hhHero') && DU.$('#hhHero').classList.contains('solo')); root.classList.toggle('hh-lock', solo || dr.classList.contains('on')); root.classList.toggle('hh-so', solo); };
    api.open = (v) => { root.classList.toggle('hh-menu', !!v); dr.classList.toggle('on', v); veil.classList.toggle('on', v); dr.setAttribute('aria-hidden', v ? 'false' : 'true'); api.sync(); if (v) DU.$('[data-hh-close]', dr).focus(); };
    api.isOpen = () => dr.classList.contains('on');
    document.addEventListener('click', (e) => { if (e.target.closest('[data-hh-open]')) api.open(!dr.classList.contains('on')); });
    DU.$('[data-hh-close]', dr).addEventListener('click', () => api.open(false));
    veil.addEventListener('click', () => api.open(false));
    dr.addEventListener('click', (e) => {
      const b = e.target.closest('[data-hh-acc]'); if (!b) return;
      const open = b.getAttribute('aria-expanded') === 'true';
      DU.$$('[data-hh-acc]', dr).forEach((x) => x.setAttribute('aria-expanded', 'false'));
      DU.$$('.hh-sub', dr).forEach((x) => x.classList.remove('on'));
      if (!open) { b.setAttribute('aria-expanded', 'true'); DU.$(`#hhSub${b.dataset.hhAcc}`, dr).classList.add('on'); }
    });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && api.isOpen()) api.open(false); });
    DU.drawerApi = api;
    return api;
  };

  DU.storeLive = (d) => DU.on('shop', d) && DU.on('shopOpen', d);

  // small "Coming soon" pop-up under the top bar, for Store and Running Man
  DU.soonPop = (kind) => {
    const tr = DU.tr, st = (DU.store.get().settings || {});
    const K = kind === 'rm'
      ? { k: DU.esc(st.runningManName || 'Running Man'), t: DU.x('soon.rmT', `Coming ${st.runningManYear || '2028'}`), p: DU.x('soon.rm', 'A free community run through Dallas with the players. Open to everyone, water on us.') }
      : { k: DU.x('nav2.store', 'Store'), t: DU.x('soon.title', 'Coming soon'), p: DU.x('soon.shop', 'The first Dallas United kit and merch are on the way.') };
    let pop = DU.$('#duSoonPop');
    if (!pop) {
      pop = document.createElement('div'); pop.id = 'duSoonPop'; pop.className = 'du-soonpop'; pop.setAttribute('role', 'dialog'); pop.setAttribute('aria-modal', 'false'); pop.setAttribute('aria-labelledby', 'duSoonT'); pop.hidden = true;
      document.body.appendChild(pop);
      document.addEventListener('click', (e) => { if (!pop.hidden && !e.target.closest('#duSoonPop, [data-store-soon], [data-rm-soon]')) pop.hidden = true; });
      document.addEventListener('keydown', (e) => { if (e.key === 'Escape') pop.hidden = true; });
    }
    if (!pop.hidden && pop.dataset.kind === kind) { pop.hidden = true; return; }
    pop.dataset.kind = kind;
    pop.innerHTML = `<button type="button" class="du-soonx" aria-label="${DU.esc(tr('nav.close', 'Close'))}">${DU.hhIc('x')}</button><img src="${DU.esc(DU.pic('brand.crestWhite', 'assets/brand/crest-white.svg'))}" alt=""><span class="du-soonk${kind === 'rm' ? ' du-rmk' : ''}">${K.k}</span><b id="duSoonT">${K.t}</b><p>${K.p}</p>`;
    DU.$('.du-soonx', pop).addEventListener('click', () => { pop.hidden = true; });
    pop.hidden = false; DU.$('.du-soonx', pop).focus();
  };
  DU.storeSoon = () => DU.soonPop('store');


  DU.cornerHTML = (d) => {
    const on = (k) => DU.on(k, d), tr = DU.tr, esc = DU.esc, ic = DU.hhIc;
    const st = d.settings || {};
    const acct = DU.pref.get('account', null) ? 'account.html' : 'login.html';
    const spons = [];
    if (on('league')) {
      const img = `<img src="${esc(DU.pic('brand.leagueLogo', 'assets/brand/mpl.png'))}" alt="${esc(st.leagueFull || st.league || 'League')}">`;
      spons.push(st.leagueUrl ? `<a class="hh-lgo" href="${esc(st.leagueUrl)}" target="_blank" rel="noopener">${img}</a>` : `<span class="hh-lgo">${img}</span>`);
    }
    // Running Man: its own site when it is live (switch "runningMan" + link); until then a "Coming 2028" pop-up (switch "rmBtn")
    if (on('runningMan') && st.runningManUrl) spons.push(`<a class="hh-rm" href="${esc(st.runningManUrl)}" target="_blank" rel="noopener"><span class="hh-rmw">${esc(st.runningManName || 'Running Man')}</span></a>`);
    else if (on('rmBtn')) spons.push(`<button type="button" class="hh-rm" data-rm-soon><span class="hh-rmw">${esc(st.runningManName || 'Running Man')}</span></button>`);
    if (on('storeBtn')) spons.push(DU.storeLive(d) ? `<a href="shop.html">${ic('bag')}<span>${DU.x('nav2.store', 'Store')}</span></a>` : `<button type="button" data-store-soon>${ic('bag')}<span>${DU.x('nav2.store', 'Store')}</span></button>`);
    const last = on('accounts')
      ? `<a class="hh-tb hh-login" href="${acct}" aria-label="${esc(tr('nav.account', 'My account'))}">${ic('user')}</a>`
      : (on('tryouts') ? `<a class="hh-tcta" href="tryouts.html">${esc(DU.x('nav2.cta', tr('hh.join', 'Join us')))}</a>` : '');
    return `${spons.length ? `<div class="hh-spons">${spons.join('<span class="hh-sep" aria-hidden="true"></span>')}</div>` : ''}<div class="hh-tools"><button type="button" class="hh-tb" data-lang="${DU.otherLang()}" aria-label="${DU.otherLang() === 'ES' ? 'Cambiar a español' : 'Switch to English'}" title="${esc(DU.LANGS.find((l) => l[0] === DU.otherLang())[1])}">${DU.flag(DU.otherLang())}</button>${last}</div>`;
  };
  DU.bindCorner = (root) => {
    DU.$$('[data-lang]', root).forEach((b) => b.addEventListener('click', () => DU.setLang(b.dataset.lang)));
    DU.$$('[data-store-soon]', root).forEach((b) => b.addEventListener('click', (e) => { e.stopPropagation(); DU.storeSoon(); }));
    DU.$$('[data-rm-soon]', root).forEach((b) => b.addEventListener('click', (e) => { e.stopPropagation(); DU.soonPop('rm'); }));
  };

  DU.topBar = (d, o, skip) => {
    const on = (k) => DU.on(k, d), tr = DU.tr, esc = DU.esc, ic = DU.hhIc;
    const body = document.body;
    const file = location.pathname.split('/').pop() || 'index.html';
    const solidPage = /^(account|founders|legal|contact)(\.html)?$/.test(file) || (/^news(\.html)?$/.test(file) && /[?&]post=/.test(location.search));
    body.classList.add('tb-on', `pg-${file.replace(/\.html$/, '') || 'index'}`); if (solidPage) body.classList.add('tb-solid-page');
    const nav2 = [['news', 'news.html'], ['matches', 'matches.html'], ['team', 'team.html'], ['dutv', 'dutv.html'], ['club214', '214-club.html']].filter((x) => on(x[0]));
    const label = (k) => (k === 'club214' ? DU.x('nav2.214', '214 Club') : tr(`nav.${k}`));
    const soon = (k) => (DU.isSoon(k, d) ? `<small class="tb-soon">${DU.x('nav2.soon', 'Soon')}</small>` : '');
    const bar = document.createElement('header'); bar.className = 'tb'; bar.setAttribute('role', 'banner');
    bar.innerHTML = `<button type="button" class="tb-dots" data-hh-open aria-label="${esc(tr('nav.menu', 'Menu'))}">${ic('menu')}<svg class="tb-x" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg></button>
      <nav class="tb-nav" aria-label="Main"><ul class="tb-links">${nav2.map(([k, href]) => `<li><a href="${href}"${o.active === k ? ' aria-current="page"' : ''}>${esc(label(k))}${soon(k)}</a></li>`).join('')}</ul></nav>
      <a class="tb-logo" href="index.html" aria-label="Dallas United FC, ${esc(tr('nav.home'))}"><img src="${esc(DU.pic('brand.crestWhite', 'assets/brand/crest-white.svg'))}" alt=""></a>
      <div class="hh-corner tb-corner">${DU.cornerHTML(d)}</div>`;
    skip.after(bar);
    DU.bindCorner(bar);
    DU.buildDrawer(d);
    const sc = () => bar.classList.toggle('solid', window.scrollY > 10);
    window.addEventListener('scroll', sc, { passive: true }); sc();
  };
})();
