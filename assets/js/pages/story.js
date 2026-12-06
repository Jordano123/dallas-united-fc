(function () {
  const d = DU.store.get(), t = DU.t, esc = DU.esc;
  const main = DU.$('#main');
  const st = d.story || {};
  const P = d.storyParts || [], C = d.storyColors || [], G = (d.storyGallery || []).filter((g) => g.img);
  const STEPS = ['heron', 'river', 'name', 'year', 'circle', 'all'];
  const stepImg = (p) => (STEPS.includes(p.step) ? `assets/brand/crest-steps/${p.step}.svg` : DU.CREST);
  const two = (n) => String(n).padStart(2, '0');
  const paras = (txt) => String(txt || '').split(/\n\s*\n/).map((x) => x.trim()).filter(Boolean).map((x) => `<p>${esc(x)}</p>`).join('');
  const ink = (hex) => { const h = String(hex).replace('#', ''); const [r, g, b] = [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16)); return (0.299 * r + 0.587 * g + 0.114 * b) > 150 ? '#14171B' : '#FFFFFF'; };

  const storyText = paras(t(st.intro)) + paras(t(st.teamText));
  const storyMedia = DU.ytEmbed(st.teamVideo) ? DU.ytPlayer(st.teamVideo).replace('autoplay=1', 'autoplay=0') : DU.media(st.teamImg || 'assets/img/fans.jpg', 'alt="" loading="lazy"');
  const crestPic = st.crestImg ? `<span class="sty-cb-bg">${DU.media(st.crestImg, 'alt="" loading="lazy"')}</span>` : `<span class="sty-cb-bg is-crest"><img src="${DU.CREST_WHITE}" alt="" loading="lazy"></span>`;
  const slidePic = (p) => (p.img ? DU.media(p.img, 'alt="" loading="lazy"') : `<span class="sty-sl-crest"><img src="${esc(stepImg(p))}" alt="" loading="lazy"></span>`);
  const showCrest = st.crestOn !== false, showParts = st.beyondOn !== false && P.length;
  const TL = (d.storyTimeline || []).filter((x) => t(x.title)).sort((a, b) => String(a.date || '').localeCompare(String(b.date || '')));
  const FD = (d.storyFounders || []).filter((x) => x.name || t(x.quote));
  const mon = (ym) => { const m = String(ym || '').match(/^(\d{4})(?:-(\d{1,2}))?/); if (!m) return esc(ym || ''); return m[2] ? new Date(Number(m[1]), Number(m[2]) - 1, 1).toLocaleDateString(DU.locale(), { month: 'short', year: 'numeric' }) : m[1]; };
  const now = new Date().toISOString().slice(0, 7);
  const tlHTML = st.timelineOn !== false && TL.length ? `<section class="stl"><div class="v2-wrap"><h2 class="v2-h2 stl-h">${esc(t(st.timelineTitle) || 'Our journey')}</h2>
    <ol class="stl-l">${TL.map((x, i) => `<li class="stl-i${String(x.date || '') > now ? ' is-next' : ''}"><span class="stl-dot" aria-hidden="true"></span><span class="stl-d">${mon(x.date)}${String(x.date || '') > now ? ` · ${DU.x('story.soon', 'Coming')}` : ''}</span>${x.img ? `<span class="stl-pic">${DU.media(x.img, 'alt="" loading="lazy"')}</span>` : ''}<b class="stl-t">${esc(t(x.title))}</b>${t(x.text) ? `<p class="stl-x">${esc(t(x.text))}</p>` : ''}</li>`).join('')}</ol></div></section>` : '';
  const fdHTML = st.foundersOn !== false && FD.length ? `<section class="sfd"><div class="v2-wrap"><h2 class="v2-h2">${esc(t(st.foundersTitle) || 'Meet the founders')}</h2>
    <div class="sfd-g">${FD.map((x) => `<figure class="sfd-c"><span class="sfd-pic">${x.img ? DU.media(x.img, `alt="${esc(x.name)}" loading="lazy"`) : `<img class="sfd-cr" src="${DU.CREST_WHITE}" alt="" loading="lazy">`}</span><figcaption>${t(x.quote) ? `<blockquote class="sfd-q">“${esc(t(x.quote))}”</blockquote>` : ''}<b class="sfd-n">${esc(x.name)}</b>${t(x.role) ? `<span class="sfd-r">${esc(t(x.role))}</span>` : ''}</figcaption></figure>`).join('')}</div></div></section>` : '';
  const honOn = (d.honoursCfg || {}).storyOn !== false;
  const VI = { city: '<path d="M3 21h18M5 21V9l5-3v15M10 21V4l9 4v13M13 10h3M13 14h3M13 18h3M7 12h1M7 16h1"/>', open: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.8-3.5 3.4-5.5 6.5-5.5s5.7 2 6.5 5.5M16 4.5a3.5 3.5 0 0 1 0 7M18 14.8c1.9.8 3.1 2.6 3.5 5.2"/>', shirt: '<path d="M8 3 4 5 2 10l3 1.5V21h14v-9.5l3-1.5-2-5-4-2c0 1.7-1.3 3-3 3S8 4.7 8 3Z"/>', heart: '<path d="M12 20s-7.5-4.6-9.3-9.2C1.4 7.4 3.6 4 7 4c2 0 3.4 1.1 5 3 1.6-1.9 3-3 5-3 3.4 0 5.6 3.4 4.3 6.8C19.5 15.4 12 20 12 20Z"/>', rise: '<path d="M3 17 9 11l4 4 8-8"/><path d="M15 7h6v6"/>', star: '<path d="m12 3 2.8 5.8 6.2.9-4.5 4.4 1.1 6.2L12 17.4l-5.6 2.9 1.1-6.2L3 9.7l6.2-.9Z"/>', ball: '<circle cx="12" cy="12" r="10"/><path d="m12 7 4 3-1.5 4.5h-5L8 10Z"/>' };
  const V = (d.storyValues || []).filter((x) => t(x.title));
  const valuesHTML = st.valuesOn !== false && V.length ? `<section class="sty-sec sty-vals"><div class="v2-wrap">
    <div class="svl-top"><h2 class="v2-h2">${esc(t(st.valuesTitle) || 'What we stand for')}</h2>${t(st.valuesIntro) ? `<p class="svl-in">${esc(t(st.valuesIntro))}</p>` : ''}</div>
    <ol class="svl-g">${V.map((x, i) => `<li class="svl"><span class="svl-n">${String(i + 1).padStart(2, '0')}</span><span class="svl-ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${VI[x.ico] || VI.star}</svg></span><b class="svl-t">${esc(t(x.title))}</b>${t(x.text) ? `<p class="svl-x">${esc(t(x.text))}</p>` : ''}</li>`).join('')}</ol>
  </div></section>` : '';

  // ===== One-page story (Club Brugge style): each chapter = a big title screen, then a text + picture screen. Chapter list at the bottom (computer) or on the right (phone).
  const IMGS = ['stadium-night.jpg', 'fans.jpg', 'community.jpg', 'matchday-stadium.jpg', 'celebrate.jpg', 'flag.jpg', 'training.jpg', 'story-river.jpg'].map((f) => `assets/img/${f}`);
  const CH = [];
  const add = (id, on, big1, big2, sub, bg, body) => { if (on) CH.push({ id, big1, big2, sub, bg: bg || IMGS[CH.length % IMGS.length], body }); };
  const frame = (inner) => `<figure class="sx-frame">${inner}</figure>`;
  add('story', st.teamOn !== false, DU.x('sx.b1', 'We are'), DU.x('sx.b2', 'Dallas'), t(st.teamTitle) || 'Our story', st.heroImg || IMGS[0],
    `<div class="sx-two"><div class="sx-tx">${storyText || `<p>${DU.x('story.tsSoon', 'The full story of how Dallas United started is coming soon.')}</p>`}</div>${frame(storyMedia)}</div>`);
  add('crest', showCrest, DU.x('sx.c1', 'The'), DU.x('sx.c2', 'Crest'), t(st.crestTitle) || 'Behind the crest', st.crestImg || IMGS[5],
    `<div class="sx-two"><div class="sx-tx">${t(st.crestText) ? `<p>${esc(t(st.crestText))}</p>` : ''}</div><figure class="sx-frame sx-crestf"><img src="${DU.CREST}" alt="Dallas United crest" loading="lazy"></figure></div>`);
  add('parts', showParts, DU.x('sx.p1', 'Piece'), DU.x('sx.p2', 'by piece'), t(st.beyondTitle) || 'Piece by piece', IMGS[7],
    `<ol class="sx-parts">${P.map((p, i) => `<li class="sx-part"><span class="sx-pp">${slidePic(p)}</span><span class="sx-pn">${two(i + 1)}</span><span class="sx-pk">${esc(t(p.tag))}</span><b>${esc(t(p.name))}</b><p>${esc(t(p.text))}</p></li>`).join('')}</ol>`);
  add('values', st.valuesOn !== false && V.length, DU.x('sx.v1', 'What we'), DU.x('sx.v2', 'stand for'), t(st.valuesTitle) || 'What we stand for', IMGS[2],
    `${t(st.valuesIntro) ? `<p class="sx-lead">${esc(t(st.valuesIntro))}</p>` : ''}<ol class="sx-vals">${V.map((x, i) => `<li><span class="sx-vn">${two(i + 1)}</span><span class="sx-vi"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${VI[x.ico] || VI.star || ''}</svg></span><b>${esc(t(x.title))}</b>${t(x.text) ? `<p>${esc(t(x.text))}</p>` : ''}</li>`).join('')}</ol>`);
  add('colors', st.colorsOn !== false && C.length, DU.x('sx.k1', 'Our'), DU.x('sx.k2', 'Colors'), t(st.colorsTitle) || 'Our colors', IMGS[1],
    `<div class="sx-cols">${C.map((c) => `<div class="sx-col" style="--c:${esc(c.hex)};--ink:${ink(c.hex)}"><span class="sx-sw"></span><span class="sx-hex">${esc(String(c.hex).toUpperCase())}</span><b>${esc(t(c.name))}</b>${t(c.text) ? `<p>${esc(t(c.text))}</p>` : ''}</div>`).join('')}</div>`);
  add('founders', st.foundersOn !== false && FD.length, DU.x('sx.f1', 'The'), DU.x('sx.f2', 'Founders'), t(st.foundersTitle) || 'Meet the founders', IMGS[4],
    `<div class="sx-fds">${FD.map((x) => `<figure class="sx-fd"><span class="sx-fdp">${x.img ? DU.media(x.img, `alt="${esc(x.name)}" loading="lazy"`) : `<img class="sx-fdc" src="${DU.CREST}" alt="" loading="lazy">`}</span><figcaption>${t(x.quote) ? `<blockquote>“${esc(t(x.quote))}”</blockquote>` : ''}<b>${esc(x.name || '')}</b>${t(x.role) ? `<small>${esc(t(x.role))}</small>` : ''}</figcaption></figure>`).join('')}</div>`);
  add('honours', honOn, DU.x('sx.h1', 'Our'), DU.x('sx.h2', 'Honours'), DU.x('sx.hs', 'Trophies and titles'), IMGS[3], DU.honoursHTML(d, { cls: 'hon-story sx-hon' }));
  add('gallery', st.galleryOn !== false && G.length, DU.x('sx.g1', 'In'), DU.x('sx.g2', 'Pictures'), t(st.galleryTitle) || 'Gallery', IMGS[6],
    `<div class="sx-gal" data-zs>${G.map((g, i) => `<figure class="sx-g g${i % 6}">${DU.media(g.img, 'alt="" loading="lazy"')}${t(g.cap) ? `<figcaption>${esc(t(g.cap))}</figcaption>` : ''}</figure>`).join('')}</div>`);
  const ARROW = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4v15M6 13l6 6 6-6"/></svg>';
  const RING = (id) => `<svg class="sx-ring" viewBox="0 0 100 100" aria-hidden="true"><defs><path id="sxr-${id}" d="M50,50 m-37,0 a37,37 0 1,1 74,0 a37,37 0 1,1 -74,0"/></defs><text><textPath href="#sxr-${id}" textLength="228" lengthAdjust="spacingAndGlyphs">WE ARE DALLAS · WE ARE DALLAS ·</textPath></text></svg>`;
  main.innerHTML = `
  <h1 class="sr-only">${esc(t(st.heroTitle) || DU.tr('nav.story'))}</h1>
  <div class="sx" data-sx>
    ${CH.map((c, i) => `<section class="sx-ch" id="ch-${c.id}" data-ch="${i}" aria-label="${esc(c.sub)}">
      <div class="sx-scr sx-intro"><span class="sx-bg">${DU.media(c.bg, `alt=""${i ? ' loading="lazy"' : ''}`)}</span><span class="sx-grain" aria-hidden="true"></span>
        <div class="sx-title"><span class="sx-b1">${esc(c.big1)}</span><span class="sx-sub">${esc(c.sub)}</span><span class="sx-b2">${esc(c.big2)}</span></div>
        <a class="sx-down" href="#chd-${c.id}" aria-label="${esc(c.sub)}">${RING(c.id)}<span class="sx-dc">${ARROW}</span></a>
      </div>
      <div class="sx-scr sx-detail" id="chd-${c.id}"><span class="sx-bg sx-bgd">${DU.media(c.bg, 'alt="" loading="lazy"')}</span><div class="v2-wrap sx-in">${c.body}</div></div>
    </section>`).join('')}
    <nav class="sx-nav" aria-label="${DU.x('sx.nav', 'Chapters')}"><ol>${CH.map((c, i) => `<li><a href="#ch-${c.id}" data-go="${i}"><span class="sx-nbg">${DU.media(c.bg, 'alt="" loading="lazy"')}</span><span class="sx-nn">${two(i + 1)}</span><span class="sx-nl">${esc(c.sub)}</span></a></li>`).join('')}</ol></nav>
  </div>`;

  DU.bindHonours(main);
  // chapter list: highlight the chapter on screen, click to jump, only shown while the story is on screen
  (() => { const root = DU.$('[data-sx]'); if (!root) return; const nav = DU.$('.sx-nav', root); const items = DU.$$('[data-go]', nav); const chs = DU.$$('[data-ch]', root);
    const setOn = (k) => items.forEach((a, j) => { a.classList.toggle('on', j === k); if (j === k) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current'); if (j === k && innerWidth > 760) a.scrollIntoView({ block: 'nearest', inline: 'nearest' }); });
    const io = new IntersectionObserver((en) => en.forEach((e) => { if (e.isIntersecting) setOn(Number(e.target.dataset.ch)); }), { rootMargin: '-45% 0px -50% 0px' });
    chs.forEach((c) => io.observe(c)); setOn(0);
    new IntersectionObserver((en) => nav.classList.toggle('show', en[0].isIntersecting), { rootMargin: '0px 0px -40% 0px' }).observe(root);
    items.forEach((a) => a.addEventListener('click', (e) => { e.preventDefault(); const c = chs[Number(a.dataset.go)]; if (c) c.scrollIntoView({ behavior: 'smooth' }); }));
    DU.$$('.sx-down', root).forEach((a) => a.addEventListener('click', (e) => { e.preventDefault(); const tg = DU.$(a.getAttribute('href')); if (tg) tg.scrollIntoView({ behavior: 'smooth' }); }));
    // titles slide in when their screen arrives
    const io2 = new IntersectionObserver((en) => en.forEach((e) => e.target.classList.toggle('in', e.isIntersecting)), { threshold: 0.35 });
    DU.$$('.sx-scr', root).forEach((x) => io2.observe(x));
  })();

  DU.layout({ active: '', v2: true });
  DU.zSlide(main);
})();
