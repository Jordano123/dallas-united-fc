(function () {
  const d = DU.store.get(), tr = DU.tr, t = DU.t, esc = DU.esc, sv = DU.sv;
  const main = DU.$('#main');
  const H = d.home2 || {};
  const on = (k) => DU.on(k, d);
  const posts = DU.publishedPosts(d);
  const arrows = (l1, l2) => `<div class="v2-arr"><button type="button" class="v2-ic" data-move="-1" aria-label="${l1}">${sv('left')}</button><button type="button" class="v2-ic" data-move="1" aria-label="${l2}">${sv('right')}</button></div>`;
  const more = (href, label) => `<a class="v2-more" href="${href}">${sv('right')}${label}</a>`;
  const pic = (src, attrs) => DU.media(src, `alt="" ${attrs || 'loading="lazy"'}`);

  const heroPosts = (() => { const f = posts.filter((p) => p.featured); return [...f, ...posts.filter((p) => !p.featured)].slice(0, Math.max(1, Math.min(6, Number(H.heroCount) || 4))); })();
  const SECS = Math.max(3, Number(H.heroSecs) || 6);
  const heroHTML = () => (on('hero') && heroPosts.length ? `
    <div class="hx-hb" data-hero style="--secs:${SECS}s">
      ${heroPosts.map((p, i) => `<div class="hx-hs${i ? '' : ' on'}" data-hs="${i}">${DU.media(p.img, `alt="" ${i ? 'loading="lazy"' : ''}`)}</div>`).join('')}
      <div class="hx-shade"></div>
      ${DU.socials(d).length ? `<div class="hx-soc">${DU.socialBtns(d)}</div>` : ''}
      <div class="hx-bot">
        <div class="hx-tx">${heroPosts.map((p, i) => `<div class="hx-t${i ? '' : ' on'}" data-ht="${i}"${i ? ' aria-hidden="true"' : ''}><span class="v2-kick gold">${esc(p.cat)}</span><h1 class="hx-h">${esc(t(p.title))}</h1><a class="v2-btn v2-btn-p" href="news.html?post=${esc(p.id)}"${i ? ' tabindex="-1"' : ''}>${tr('c.readMore')}</a></div>`).join('')}</div>
        ${heroPosts.length > 1 ? `<div class="hx-tabs" role="tablist" aria-label="${DU.x('hx.stories', 'Top stories')}">${heroPosts.map((p, i) => `<button type="button" class="hx-tab${i ? '' : ' on'}" role="tab" aria-selected="${!i}" data-tab="${i}"><i class="hx-bar"></i>${DU.media(p.img, 'alt="" loading="lazy"')}<span>${esc(t(p.title))}</span></button>`).join('')}</div>` : ''}
      </div>
    </div>` : '');

  const nextUp = (x) => { const lf = x.fixtures.find((f) => DU.liveFor(x, f)); if (lf) return lf; const now = Date.now(); return DU.sortFx(x.fixtures).find((f) => ['Upcoming', 'Live', 'Half-time'].includes(f.status) && DU.dt(f.date, f.time).getTime() > now - 2.5 * 36e5) || null; };
  const stripColor = (c) => (c === 'Texas Cup' ? 'cup' : c === 'Friendly' ? 'fr' : '');
  const lgName = (f) => (f.comp === 'League' ? [d.settings.leagueShort || d.settings.league, d.settings.leagueDivision].filter(Boolean).join(' ') : DU.compName(f.comp));
  const matchCards = (x) => {
    const list = DU.sortFx(x.fixtures).filter((f) => f.status !== 'Postponed' && (f.status === 'Full time' || f.status === 'Live' || f.status === 'Half-time' || DU.liveFor(x, f) || !(DU.dt(f.date, f.time).getTime() < Date.now() - 2.5 * 36e5)));
    const nx = nextUp(x);
    const ni = nx ? list.findIndex((f) => f.id === nx.id) : -1;
    return list.map((f) => {
      const [a, b] = DU.teams(f); const lv = DU.liveFor(x, f);
      const live = !!lv || f.status === 'Live' || f.status === 'Half-time';
      const [sa, sb] = lv ? (f.ha === 'Home' ? [lv.L.du, lv.L.op] : [lv.L.op, lv.L.du]) : DU.score(f);
      const mid = f.status === 'Full time'
        ? `<div class="hx-score">${esc(sa)} : ${esc(sb)}</div><div class="hx-msub">${tr('c.fullTime')} · ${esc(DU.fmtDay(f.date))}</div>`
        : live ? `<div class="hx-score">${esc(sa || 0)} : ${esc(sb || 0)}</div><div class="hx-msub"><span class="live-dot"></span> ${tr('c.live')}${lv ? ` · ${esc(lv.label)}` : ''}</div>`
          : `<div class="hx-mdate">${esc(DU.fmtDate(f.date))}</div><div class="hx-msub">${esc(DU.fmtTime(f.time))} · ${f.ha === 'Home' ? DU.x('hx.home', 'Home') : DU.x('hx.away', 'Away')}</div>`;
      const isNext = nx && f.id === nx.id;
      return `<a class="hx-mc${isNext ? ' next' : ''}${live ? ' live' : ''}" href="match-centre.html?id=${esc(f.id)}"${isNext ? ' data-next' : ''}>
        <span class="hx-strip ${stripColor(f.comp)}"></span>${isNext ? `<span class="hx-ntag">${live ? tr('c.live') : DU.x('hx.next', 'Next match')}</span>` : f.status === 'Full time' ? `<span class="hx-ntag hx-ntag-l">${DU.x('hx.lastRes', 'Last match')}</span>` : f.status === 'Upcoming' && ni >= 0 && list.indexOf(f) > ni ? `<span class="hx-ntag hx-ntag-f">${DU.x('hx.follow2', 'Next match')}</span>` : f.status === 'Upcoming' && ni >= 0 && list.indexOf(f) < ni ? `<span class="hx-ntag hx-ntag-p">${DU.x('hx.tbc', 'Score to come')}</span>` : ''}
        <span class="hx-mci">${DU.crestFor(a, f, 'hx-crest')}<span><span class="hx-mcomp">${esc(lgName(f))}</span>${mid}</span>${DU.crestFor(b, f, 'hx-crest')}</span></a>`;
    }).join('');
  };
  const nextHTML = () => (on('matchday') && d.fixtures.length ? `
    <div class="hx-nm" data-slider>
      <div class="hx-nmh"><div class="hx-cd" data-cd></div><a class="v2-btn v2-btn-o" href="matches.html">${DU.x('h.allMatches', 'All matches')}</a></div>
      <div class="v2-trk hx-mrow" data-trk>${matchCards(d)}</div>
      <div class="hx-nmf">${arrows(DU.x('hx.prevM', 'Earlier matches'), DU.x('hx.nextM', 'Later matches'))}<span class="hx-dots" data-mdots aria-hidden="true"></span></div>
      <a class="v2-btn v2-btn-o hx-allm" href="matches.html">${DU.x('h.allMatches', 'All matches')}</a>
    </div>` : '');

  const lead = posts.find((p) => p.featured && !heroPosts.slice(0, 1).includes(p)) || posts[0];
  const rest = posts.filter((p) => p !== lead).slice(0, 8);
  const newsBox = (p, i) => { const v = DU.isVideo(p.img) || /video|highlight/i.test(p.cat || ''); return `<a class="nb${p.size === 'Wide' || (p.size !== 'Normal' && i % 4 === 2) ? ' nb-w' : ''}" href="news.html?post=${esc(p.id)}">${pic(p.img || DU.pic('brand.noPhoto', 'assets/img/stadium-night.jpg'))}<span class="nb-sh"></span>${v ? `<span class="nb-play">${DU.lu('play')}</span>` : ''}<span class="nb-tx"><span class="nb-cat">${esc(p.cat)}</span><span class="nb-t">${esc(t(p.title))}</span><span class="nb-btn">${v ? DU.x('hx.watchVid', 'Watch video') : DU.x('hx.readArt', 'Read article')}</span></span></a>`; };
  const newsCard = (p) => `<a class="hx-nc" href="news.html?post=${esc(p.id)}"><span class="hx-ncp">${pic(p.img)}</span><span class="hx-ncx"><span class="v2-kick cat">${esc(p.cat)}</span><span class="hx-nct">${esc(t(p.title))}</span><span class="hx-date">${esc(DU.fmtDate(p.date))}</span></span></a>`;

  const igLink = d.settings.instagram || `https://instagram.com/${H.igHandle || ''}`;
  const igNum = (n) => (n == null || n === '' ? '' : (n >= 10000 ? `${Math.round(n / 1000)}K` : n >= 1000 ? `${(n / 1000).toFixed(1).replace(/\.0$/, '')}K` : String(n)));
  const igKind = { reel: 'clapperboard', video: 'clapperboard', carousel: 'copy' };
  const igTile = (p) => {
    const vid = p.video || (DU.isVideo(p.image) ? p.image : '');
    const still = p.image && !DU.isVideo(p.image) ? p.image : '';
    const kind = p.kind || (vid ? 'video' : 'image');
    const media = vid ? `${still ? `<img class="hx-igp" src="${esc(still)}" alt="" loading="lazy">` : ''}<video class="hx-igv" ${still ? `data-src="${esc(vid)}" preload="none"` : `src="${esc(vid)}" preload="metadata"`} muted loop playsinline aria-hidden="true"></video>` : `<img class="hx-igp" src="${esc(still || DU.pic('brand.noPhoto', 'assets/img/stadium-night.jpg'))}" alt="" loading="lazy">`;
    const stats = [p.likes != null && p.likes !== '' ? `<span>${DU.lu('heart')}${igNum(p.likes)}</span>` : '', p.comments != null && p.comments !== '' ? `<span>${DU.lu('message-circle')}${igNum(p.comments)}</span>` : ''].join('');
    const when = p.date ? DU.fmtDate(String(p.date).slice(0, 10)) : '';
    return `<a class="hx-igt${vid ? ' has-v' : ''}" href="${esc(p.link || igLink)}" target="_blank" rel="noopener" aria-label="${esc(String(p.caption || '').slice(0, 120) || DU.x('hx.igView', 'View on Instagram'))}">${media}${igKind[kind] ? `<span class="hx-igb">${DU.lu(igKind[kind])}</span>` : ''}<span class="hx-igo"><span class="hx-igc">${esc(String(p.caption || '').slice(0, 220))}</span><span class="hx-igm">${stats}${when ? `<time>${esc(when)}</time>` : ''}</span><small>${DU.brand('instagram')}${DU.x('hx.igView', 'View on Instagram')}</small></span></a>`;
  };
  const igPages = (arr) => { const out = []; const per = DU.igPer(); for (let i = 0; i < arr.length; i += per) out.push(`<div class="hx-igpg">${arr.slice(i, i + per).map(igTile).join('')}</div>`); return out.join(''); };
  const igManual = (d.igPosts || []).filter((p) => p.img).map((p) => ({ image: p.img, caption: t(p.caption), link: p.link, kind: p.kind || '', likes: p.likes, comments: p.comments, date: p.date }));

  const vids = (d.videos || []).slice(0, 10);
  const tvCard = (v) => `<button type="button" class="hx-tc" data-play="${esc(v.id)}">${pic(v.thumb || DU.pic('brand.noPhoto', 'assets/img/stadium-night.jpg'))}<span class="hx-tcs"></span><span class="hx-play">${sv('play')}</span><span class="hx-tcx"><span class="v2-kick gold">${esc(v.cat || '')}</span><span class="hx-tct">${esc(t(v.title))}</span></span></button>`;
  const nu = nextUp(d); const upcoming = nu ? DU.sortFx(d.fixtures).filter((f) => DU.dt(f.date, f.time) >= DU.dt(nu.date, nu.time) && ['Upcoming', 'Live', 'Half-time'].includes(f.status)).slice(0, 10) : [];
  const gameCard = (f) => {
    const [a, b] = DU.teams(f); const live = DU.liveFor(d, f) || f.status === 'Live' || f.status === 'Half-time';
    const tix = DU.ticketsOn(d) && f.ha === 'Home' && (f.tickets || d.settings.ticketPage);
    return `<div class="hx-gc">${pic(f.img || H.gamesImg || DU.pic('matches.heroImg', 'assets/img/matchday-stadium.jpg'))}<div class="hx-gcx">
      <span class="v2-kick gold">${esc(lgName(f))}</span><span class="hx-gcd">${esc(DU.fmtDay(f.date))} · ${esc(DU.fmtTime(f.time))}</span>
      <span class="hx-gcr">${DU.crestFor(a, f, 'hx-crest')}${DU.crestFor(b, f, 'hx-crest')}</span>
      <span class="hx-gn">${esc(a)}<span>${esc(b)}</span></span><span class="hx-gcv">${esc(f.venue || '')}</span>
      ${live ? `<a class="v2-btn v2-btn-live" href="match-centre.html?id=${esc(f.id)}"><span class="live-dot"></span>${tr('c.live')} · ${tr('c.matchCentre')}</a>`
        : tix ? `<a class="v2-btn v2-btn-p" href="${esc(DU.ticketUrl(f, d))}" target="_blank" rel="noopener">${DU.x('hx.tix', 'Tickets')}</a>`
          : `<a class="v2-btn v2-btn-o" href="match-centre.html?id=${esc(f.id)}">${tr('c.matchCentre')}</a>`}</div></div>`;
  };

  const slides = (d.storeSlides || []).filter((s) => s.img);

  const fan = (cards, img, label, small) => { const c = (cards || []).slice(0, 4); return `<div class="hx-fan">${c.map((x, i) => `<div class="hx-fc hx-f${i + 1}">${pic(x.img)}<b>${esc(t(x.label))}</b></div>`).join('')}<div class="hx-fc hx-f0"><img src="${esc(img)}" alt="" loading="lazy"><b>${esc(label)}</b><small>${esc(small)}</small></div></div>`; };
  const show214 = on('club214') && H.c214On !== false && (!d.clubTexts || d.clubTexts.on !== false);
  const showFd = on('founders') && H.fdOn !== false;

  const hhOn = on('hero') && on('heroVideo') && H.hhOn !== false;
  const mtnOn = on('moreThanName') && H.mtnOn !== false;
  const heroBox = !hhOn && on('hero') ? heroHTML() : '', nextBox = on('matchday') ? nextHTML() : '';
  const nbMode = { Glass: 'glass', Solid: 'solid' }[H.nextBg] || 'none';
  const bgk = H.bgLook === 'Faint (old look)' ? '' : H.bgLook === 'Soft' ? ' bgs' : ' bgc';
  const usePic = H.hhMedia === 'Picture';
  const hhHero = () => `<section class="hh-hero" id="hhHero" aria-label="Dallas United FC">
    ${usePic ? `<img class="hh-poster" id="hhPic" src="${esc(H.hhImg || H.hhPoster || 'assets/video/club-loop-poster.jpg')}" alt="">` : `<video id="hhVid" src="${esc(H.hhVideo || d.homeTexts.videoUrl || 'assets/video/club-loop.mp4')}" poster="${esc(H.hhPoster || d.homeTexts.videoImg || 'assets/video/club-loop-poster.jpg')}" autoplay muted loop playsinline preload="auto" disablepictureinpicture></video>`}
    <div class="hh-shade"></div><div class="hh-cap" id="hhCap" aria-live="off"></div>
    <div class="hh-corner hh-chrome"></div>
    <nav class="hh-qk" aria-label="${esc(tr('hh.quick', 'Quick links'))}">${DU.railItems(d).map(([, l, h]) => `<a href="${h}">${esc(l)}</a>`).join('')}<button type="button" data-hh-open>${esc(tr('hh.more', 'More'))}</button></nav>
    <button type="button" class="hh-up" id="hhUp" aria-label="${esc(tr('hh.upOn', 'Show only the video'))}"><svg class="hh-mouse" viewBox="0 0 28 54" aria-hidden="true"><path class="hh-cu" d="m8.5 7.5 5.5-5 5.5 5"/><rect x="3.5" y="13" width="21" height="29" rx="10.5"/><path class="hh-wheel" d="M14 19.5v5"/><path class="hh-cd" d="m8.5 47.5 5.5 5 5.5-5"/></svg></button>
    </section>`;
  const pth = (dd, i, c) => `<path pathLength="1" style="--i:${i}"${c ? ` class="${c}"` : ''} d="${dd}"/>`;
  const sigSVG = '<svg viewBox="0 0 300 110" role="img" aria-label="Signature"><path pathLength="1" d="M12 78C30 20 52 18 50 52C49 78 30 96 38 70C48 38 78 22 86 46C92 66 74 84 84 66C96 44 112 40 118 56C124 70 110 80 122 64C134 48 150 46 150 62C150 72 146 78 158 66C172 52 188 50 190 64C192 76 186 82 200 66C214 50 236 46 252 52"/><path pathLength="1" d="M20 94C90 84 190 102 284 80"/></svg>';
  const sigSVG2 = '<svg viewBox="0 0 300 110" role="img" aria-label="Signature"><path pathLength="1" d="M10 72C22 28 44 22 48 46C52 72 34 92 30 66C28 48 58 28 76 40C92 52 70 80 92 62C110 46 126 52 122 68C120 80 138 72 144 56C148 46 164 46 162 62C160 78 178 80 192 58C200 44 218 42 234 56C248 66 260 60 274 46"/><path pathLength="1" d="M16 94C70 102 170 86 276 92"/></svg>';
  const TEXAS = "M63.0 2.0L115.2 2.0L115.2 40.8 L115.2 40.8C117.5 42.0 124.7 46.5 129.0 48.0C133.3 49.5 137.3 49.0 141.0 50.0C144.8 51.0 147.6 52.8 151.4 54.0C155.1 55.2 159.7 56.8 163.4 57.0C167.1 57.2 170.3 55.2 173.7 55.0C177.2 54.8 180.3 56.2 184.0 56.0C187.8 55.8 191.8 53.5 196.1 54.0C200.4 54.5 206.2 57.8 209.8 59.0C213.5 60.2 216.4 60.7 217.8 61.0 L217.8 61.0C217.8 66.2 216.3 83.5 217.8 92.0C219.2 100.5 225.7 106.7 226.7 112.0C227.7 117.3 224.7 120.3 223.6 124.0C222.5 127.7 220.7 132.3 220.2 134.0 L220.2 134.0C217.9 135.8 212.1 140.7 206.4 145.0C200.7 149.3 191.8 155.8 185.8 160.0C179.7 164.2 174.0 166.7 170.3 170.0C166.6 173.3 165.1 175.7 163.4 180.0C161.7 184.3 159.8 190.5 160.0 196.0C160.1 201.5 163.5 210.2 164.3 213.0 L164.3 213.0C161.2 212.7 151.8 212.7 146.2 211.0C140.6 209.3 134.4 207.8 130.7 203.0C127.0 198.2 127.9 189.5 123.8 182.0C119.8 174.5 112.1 165.6 106.6 158.0C101.2 150.4 96.3 140.5 91.2 136.6C86.0 132.7 79.4 134.2 75.7 134.4C72.0 134.6 71.1 135.0 68.8 138.0C66.5 141.0 65.6 151.1 61.9 152.4C58.2 153.7 51.0 149.7 46.4 146.0C41.9 142.3 37.3 134.7 34.4 130.0C31.5 125.3 33.0 122.3 29.2 118.0C25.5 113.7 16.6 107.7 12.0 104.0C7.5 100.3 3.4 97.3 1.7 96.0 L1.7 96.0L1.7 92.0L62.6 92.0L63.0 2.0Z";
  const RIVER = "M159.1 69.0C160.5 69.8 165.7 72.0 167.7 74.0C169.7 76.0 169.3 78.0 171.1 81.0C173.0 84.0 176.6 88.3 178.9 92.0C181.2 95.7 182.8 99.2 184.9 103.0C187.1 106.8 189.2 111.2 191.8 115.0C194.4 118.8 198.4 122.5 200.4 126.0C202.4 129.5 203.2 134.3 203.8 136.0";
  const STAR = "M170.3 69.0L172.1 74.0L177.4 74.2L173.2 77.5L174.7 82.6L170.3 79.6L165.9 82.6L167.4 77.5L163.2 74.2L168.5 74.0Z";
  const mapSVG = `<svg viewBox="-4 -4 238 224" role="img" aria-label="Texas">${pth(TEXAS, 0)}</svg>`;
  const armSVG = '<svg viewBox="0 0 310 180" role="img" aria-label="Armadillo"><path pathLength="1" style="--i:0" d="M92 76C108 22 214 12 256 88"/><path pathLength="1" style="--i:1" d="M92 76C98 106 130 120 172 120C212 120 240 112 252 102"/><path pathLength="1" style="--i:2" d="M254 90C282 98 296 128 302 158C286 138 270 120 248 108"/><path pathLength="1" style="--i:3" d="M92 74C78 74 58 84 40 100C36 104 38 108 44 108C60 108 76 104 92 100"/><path pathLength="1" style="--i:4" d="M102 62C98 44 108 36 114 42C116 52 110 62 106 66"/><path pathLength="1" class="rd" style="--i:5" d="M132 36C126 56 128 80 136 100"/><path pathLength="1" class="rd" style="--i:6" d="M160 28C154 52 156 80 164 106"/><path pathLength="1" class="rd" style="--i:7" d="M190 28C186 52 188 82 194 108"/><path pathLength="1" class="rd" style="--i:8" d="M218 38C216 58 218 82 224 102"/><path pathLength="1" style="--i:9" d="M112 116C110 134 108 142 100 150L120 150C124 142 128 130 130 120"/><path pathLength="1" style="--i:9" d="M212 116C212 134 210 144 204 152L226 152C230 144 232 130 232 110"/><path pathLength="1" style="--i:10" d="M66 90a1.6 1.6 0 1 0 .1 0"/></svg>';
  const d214 = '<svg viewBox="0 0 230 120" role="img" aria-label="214"><path pathLength="1" style="--i:0" d="M14 36C16 12 64 6 68 32C72 54 32 72 14 98L74 98"/><path pathLength="1" style="--i:2" d="M94 28L114 10L114 98"/><path pathLength="1" style="--i:3" d="M96 98L132 98"/><path pathLength="1" style="--i:4" d="M200 98L200 10L150 70L214 70"/><path pathLength="1" class="rd" style="--i:6" d="M10 112C70 104 150 108 220 102"/></svg>';
  const sigBlock = (img, svg, role) => `<div class="mtn-sg">${img ? DU.media(img, 'alt="Signature" loading="lazy"') : svg}${t(role) ? `<span class="mtn-who">${esc(t(role))}</span>` : ''}</div>`;
  const mtnHTML = () => {
    const nm = String(H.mtnName || 'Dallas United').trim().split(/\s+/); const r1 = nm.shift(), r2 = nm.join(' ') || r1;
    const lines = String(t(H.mtnLine) || 'We are / more than a name').split('/').map((x) => x.trim()).filter(Boolean);
    const art = H.mtnArt !== false;
    const six = String(t(H.mtnSix) || '').trim();
    const coords = H.mtnCoords === undefined ? '32.7767° N · 96.7970° W' : H.mtnCoords;
    return `<section class="mtn" id="hhMtn" aria-label="${esc(String(H.mtnName || 'Dallas United'))}"><div class="mtn-in"><h2 class="mtn-big"><span class="r r1">${esc(r1)}</span><span class="r r2">${esc(r2)}</span></h2>
      <div class="mtn-sub${art ? '' : ' no-art'}">${art ? `<figure class="mtn-k mtn-d a">${mapSVG}</figure>` : ''}<div class="mtn-k mtn-mid"><p class="mtn-t${lines.length === 1 ? ' mtn-one' : ''}">${lines.length === 1 ? `<span class="mtn-ring">${esc(lines[0])}<svg class="mtn-circ" viewBox="0 0 300 120" preserveAspectRatio="none" aria-hidden="true"><path pathLength="1" d="M44 30C92 8 228 4 274 34c30 20 18 56-36 70-62 16-176 16-220-12C-14 70 12 34 70 20c40-9 92-10 140-6"/></svg></span>` : lines.map((l) => `<span>${esc(l)}</span>`).join('')}</p>${six ? `<p class="mtn-six">${esc(six)}</p>` : ''}</div>${art ? `<figure class="mtn-k mtn-d c">${H.armImg ? DU.media(H.armImg, 'alt="Dallas United crest" loading="lazy"') : H.mtnOldArt === true ? armSVG : `<img class="mtn-crest" src="${esc(DU.CREST_WHITE)}" alt="Dallas United crest" loading="lazy">`}<figcaption>${esc(DU.x('mtn.arm', 'Dallas, Texas'))}</figcaption></figure>` : ''}</div></div>
      <div class="v2-wrap mtn-foot"><div class="mtn-estw">${H.founded ? `<div class="mtn-est"><span>${esc(t(H.foundedLabel) || 'Founded in')}</span><i></i><b>${esc(H.founded)}</b></div>` : ''}${coords ? `<span class="mtn-co">${esc(coords)}</span>` : ''}</div>
      <figure class="mtn-d mtn-214">${d214}<figcaption>${esc(DU.x('mtn.214', 'Our area code'))}</figcaption></figure>
      <div class="mtn-sgs">${sigBlock(H.sigImg, sigSVG, H.sigRole)}${H.sig2On === false ? '' : sigBlock(H.sigImg2, sigSVG2, H.sigRole2)}</div></div>
      <svg width="0" height="0" style="position:absolute" aria-hidden="true"><filter id="mtn-mb" x="-20%" y="-5%" width="140%" height="110%" color-interpolation-filters="sRGB"><feGaussianBlur id="mtn-bl" stdDeviation="0 0"/></filter></svg></section>`;
  };
  main.innerHTML = `
${hhOn ? hhHero() + '<div class="hh-sheet" id="hhSheet">' : ''}
${heroBox ? `<section class="hx-hero"><div class="v2-wrap">${heroBox}</div></section>` : ''}
${nextBox ? `<section class="hx-next${hhOn ? ` hh-nb-${nbMode}` : ''}"${hhOn ? ' id="hhNext"' : ''}><span class="hx-next-bg" aria-hidden="true"></span><div class="v2-wrap">${nextBox}</div></section>` : ''}

${on('news') && posts.length ? `
  <section class="v2-sec v2-lt${H.newsBoxes !== false ? ' nbx' : ''}" data-slider><div class="v2-wrap">
    ${H.newsBoxes !== false ? `<h2 class="sr-only">${tr('h.latest')}</h2>
    <div class="v2-trk nb-trk" data-trk>${posts.slice(0, 12).map(newsBox).join('')}</div>
    <div class="nbx-bar hx-foot">${arrows(DU.x('hx.prevN', 'Earlier news'), DU.x('hx.nextN', 'More news'))}${more('news.html', DU.x('hx.allNews', 'All news'))}</div>` : `<div class="v2-sh"><h2 class="v2-h2">${tr('h.latest')}</h2><div class="v2-shr">${arrows(DU.x('hx.prevN', 'Earlier news'), DU.x('hx.nextN', 'More news'))}${more('news.html', DU.x('hx.allNews', 'All news'))}</div></div>
    ${lead ? `<a class="hx-feat" href="news.html?post=${esc(lead.id)}">${pic(lead.img)}<span class="hx-featx"><span class="v2-kick cat">${esc(lead.cat)}</span><span class="hx-featt">${esc(t(lead.title))}</span>${t(lead.sum) ? `<span class="hx-sum">${esc(t(lead.sum))}</span>` : ''}<span class="hx-date">${esc(DU.fmtDate(lead.date))}</span><span class="v2-more">${sv('right')}${tr('c.readMore')}</span></span></a>` : ''}
    ${rest.length ? `<div class="v2-trk hx-ntr" data-trk>${rest.map(newsCard).join('')}</div>` : ''}`}
  </div></section>` : ''}

${(H.igOn !== false) || (d.homeTexts.videoOn && d.homeTexts.videoUrl && on('video')) ? `
  <section class="v2-sec v2-wt hx-social">
    ${H.igOn !== false ? `<div class="v2-wrap">
      <div class="hx-igh"><img class="hx-igav" src="${DU.CREST}" alt=""><span class="hx-ign"><b data-ig-user>${esc(H.igHandle || 'dallasunitedfc')}</b><span data-ig-name>${esc(H.igName || d.settings.clubName)}</span></span><span class="hx-igst" data-ig-st>${[[H.igPosts, DU.x('hx.igP', 'posts')], [H.igFollowers, DU.x('hx.igF', 'followers')], [H.igFollowing, DU.x('hx.igFg', 'following')]].filter(([n]) => n !== undefined && n !== '').map(([n, l]) => `<span><b>${esc(n)}</b><small>${l}</small></span>`).join('')}</span><a class="v2-btn v2-btn-d" href="${esc(igLink)}" target="_blank" rel="noopener">${sv('instagram')}${DU.x('hx.follow', 'Follow')}</a></div>
      <div class="hx-igw"><button type="button" class="hx-iga prev" data-igm="-1" aria-label="${esc(DU.x('hx.igPrev', 'Previous posts'))}">${DU.lu('chevron-left')}</button><div class="hx-igg" data-ig>${igPages(igManual.slice(0, 20))}</div><button type="button" class="hx-iga next" data-igm="1" aria-label="${esc(DU.x('hx.igNext', 'More posts'))}">${DU.lu('chevron-right')}</button></div>
    </div>` : ''}
  </section>` : ''}

${on('team') && (d.spotlight || {}).on !== false ? (() => {
  const pl = d.people.filter((p) => p.group === 'Player' && p.visible !== false);
  const picked = (d.spotlightItems || []).map((it) => ({ p: pl.find((x) => x.id === it.pid), q: t(it.quote) })).filter((x) => x.p);
  const list = picked.length ? picked : pl.map((p) => ({ p, q: '' }));
  if (!list.length) return '';
  const POS = { Goalkeeper: 'GK', Defender: 'DEF', Midfielder: 'MID', Forward: 'FWD' };
  const age = (dob) => { if (!dob) return ''; const b = new Date(dob), n = new Date(); let a = n.getFullYear() - b.getFullYear(); if (n < new Date(n.getFullYear(), b.getMonth(), b.getDate())) a -= 1; return a; };
  const slide = ({ p, q }, i) => { const st = [[POS[p.pos] || p.pos, DU.x('pp.pos', 'Position')], [age(p.dob), DU.x('tq.age', 'Years')], [p.nat ? String(p.nat).slice(0, 3).toUpperCase() : '', DU.x('pp.nat', 'Nationality')]].filter((x) => x[0]);
    return `<div class="spx-s${i === 0 ? ' on' : ''}" data-i="${i}"${i === 0 ? '' : ' hidden'}>
      <div class="spx-ph">${p.img ? `<img src="${esc(p.img)}" alt="${esc(p.first)} ${esc(p.last)}" loading="lazy">` : ''}${p.no ? `<span class="spx-no">${esc(p.no)}</span>` : ''}</div>
      <div class="spx-tx"><span class="spx-k">${DU.x('spx.k', 'Player spotlight')}</span><h2 class="spx-h">${esc(p.first)}<br>${esc(p.last)}</h2>
        ${q ? `<blockquote class="spx-q">“${esc(q)}”</blockquote>` : ''}
        <div class="spx-st">${st.map(([v, k]) => `<div><b>${esc(v)}</b><small>${k}</small></div>`).join('')}</div>
        <div class="spx-act"><a class="v2-btn v2-btn-p" href="team.html?p=${encodeURIComponent(p.id)}">${DU.x('tq.profile', 'Player profile')} ›</a>${list.length > 1 ? `<button type="button" class="v2-ic spx-prev" aria-label="${DU.x('spx.prev', 'Previous player')}">‹</button><button type="button" class="v2-ic spx-next" aria-label="${DU.x('spx.next', 'Next player')}">›</button><span class="spx-dots">${list.slice(0, 12).map((_, j) => `<i class="${j === i ? 'on' : ''}"></i>`).join('')}</span>` : ''}</div></div></div>`; };
  return `<section class="spx" data-spx aria-roledescription="carousel" aria-label="${DU.x('spx.k', 'Player spotlight')}">${list.map(slide).join('')}</section>`;
})() : ''}
${on('dutv') && vids.length ? `
  <section class="v2-sec hx-dark" data-slider>${H.tvImg ? `<span class="hx-bg${bgk}">${pic(H.tvImg)}</span>` : ''}
    <div class="v2-wrap hx-sh"><div class="hx-sl"><h2 class="v2-big">DU TV</h2>${t(H.tvText) ? `<p>${esc(t(H.tvText))}</p>` : ''}</div>${arrows(DU.x('hx.prevV', 'Earlier videos'), DU.x('hx.nextV', 'More videos'))}</div>
    <div class="hx-side hx-side2"><div class="v2-trk hx-ttr" data-trk>${vids.map(tvCard).join('')}</div></div>
    <div class="v2-wrap"><div class="hx-foot hx-foot2">${more('dutv.html', DU.x('hx.allTv', 'Go to DU TV'))}</div></div>
  </section>` : ''}

${on('matches') && H.gamesOn !== false && upcoming.length ? `
  <section class="v2-sec hx-dark hx-games hx-gap" data-slider>${H.gamesImg ? `<span class="hx-bg${bgk}">${pic(H.gamesImg)}</span>` : ''}
    <div class="v2-wrap hx-sh"><div class="hx-sl"><h2 class="v2-big">${esc(t(H.gamesTitle) || 'Games')}</h2>${t(H.gamesText) ? `<p>${esc(t(H.gamesText))}</p>` : ''}</div>${arrows(DU.x('hx.prevG', 'Earlier games'), DU.x('hx.nextG', 'Later games'))}</div>
    <div class="hx-side hx-side2"><div class="v2-trk hx-ttr" data-trk>${upcoming.map(gameCard).join('')}</div></div>
    <div class="v2-wrap"><div class="hx-foot hx-foot2">${more('matches.html', DU.x('h.allMatches', 'All matches'))}</div></div>
  </section>` : ''}

${on('support') && d.donationCfg && d.donationCfg.homeOn !== false ? (() => {
  const C = d.donationCfg; const r = C.raisedBase + (d.donations || []).reduce((a, x) => a + Number(x.amount || 0), 0); const pc = Math.min(100, Math.round((100 * r) / (C.goal || 1)));
  return `<section class="fund"><div class="v2-wrap fund-in"><div class="fund-t"><h2>${esc(t(C.title) || 'Help us get to Season 2')}</h2><p><b>$${r.toLocaleString('en-US')}</b> ${DU.x('fund.of', 'raised of')} $${Number(C.goal).toLocaleString('en-US')}</p></div>
    <div class="fund-bar" role="progressbar" aria-valuenow="${pc}" aria-valuemin="0" aria-valuemax="100" aria-label="${DU.x('fund.aria', 'Season goal')}"><i style="width:${pc}%"></i><span>${pc}%</span></div>
    <a class="v2-btn v2-btn-p" href="${C.link ? esc(C.link) : 'support.html'}"${C.link ? ' target="_blank" rel="noopener"' : ''}>${DU.x('fund.give', 'Donate')}</a></div></section>`;
})() : ''}
${on('standings') ? (() => {
  const rows = [...(d.table.league.rows || [])].sort((x, y) => (y.pts - x.pts) || ((y.gf - y.ga) - (x.gf - x.ga)) || (y.gf - x.gf));
  let top = rows.slice(0, 5); const mi = rows.findIndex((r) => r.us); if (mi > 4) top = [...rows.slice(0, 4), rows[mi]];
  const code = (name, f) => (name === 'Dallas United' ? 'DU' : (f && f.oppShort) || String(name).split(/\s+/).map((w) => w[0]).join('').slice(0, 3).toUpperCase());
  const fxOf = (name) => d.fixtures.find((g) => g.opp === name);
  const crestRow = (r) => (r.us ? DU.ourCrest('ft-tc') : fxOf(r.name) ? DU.oppCrest(fxOf(r.name), 'ft-tc') : `<span class="ft-tc ft-ini">${esc(code(r.name))}</span>`);
  const lr = DU.lastResult(d), nx = DU.nextFixture(d); const st0 = d.settings || {};
  const lg = esc(st0.leagueFull || st0.league || 'Metroplex Premier League');
  const card = (f, done) => { if (!f) return ''; const [a, b] = DU.teams(f), [x1, x2] = DU.score(f);
    const when = `${DU.dt(f.date).toLocaleDateString(DU.locale(), { day: '2-digit', month: '2-digit', year: '2-digit' })} · ${DU.fmtTime(f.time)}`;
    return `<div class="ft-card"><div class="ft-top"><h3 class="ft-k">${done ? DU.x('ft.last', 'Last match') : DU.x('ft.next', 'Next match')}</h3><span class="ft-lg">${/^league$/i.test(DU.compName(f.comp)) || f.comp === 'League' ? lg : esc(DU.compName(f.comp))}</span></div>
      <span class="ft-when">${esc(when)}</span>
      <div class="ft-m"><b class="ft-c">${esc(code(a, f))}</b>${DU.crestFor(a, f, 'ft-cr')}<b class="ft-s${done ? '' : ' vs'}">${done ? `${esc(x1)} - ${esc(x2)}` : 'VS'}</b>${DU.crestFor(b, f, 'ft-cr')}<b class="ft-c">${esc(code(b, f))}</b></div>
      ${done ? '' : DU.cdHTML(f).replace('mr-cd mch-cd', 'mr-cd ft-cd')}
      ${f.venue ? `<span class="ft-venue">${esc(f.venue)}</span>` : ''}
      ${on('matchCentre') ? `<a class="v2-btn v2-btn-p ft-btn" href="match-centre.html?id=${encodeURIComponent(f.id)}">${done ? DU.x('ft.report', 'Match report') : tr('c.matchCentre')}</a>` : ''}</div>`; };
  const tbl = `<div class="ft-card ft-tbl"><div class="ft-top"><h3 class="ft-k">${DU.x('ft.rankH', 'Ranking')}</h3><span class="ft-lg">${lg}</span></div><div class="ft-th"><span>#</span><span></span><span>${DU.x('ft.team', 'Team')}</span><span>${DU.x('ft.pts', 'PTS')}</span></div><ol>${top.map((r) => `<li class="${r.us ? 'us' : ''}"><span class="ft-p">${rows.indexOf(r) + 1}</span>${crestRow(r)}<span class="ft-n">${esc(code(r.name, fxOf(r.name)))}</span><b class="ft-pts">${r.pts}</b></li>`).join('')}</ol></div>`;
  return `<section class="v2-sec ft-sec"><div class="v2-wrap">
    <div class="ft-head"><h2 class="v2-big">${DU.x('ft.h', 'Fixtures & table')}</h2><div class="ft-links"><a class="v2-btn v2-btn-o" href="matches.html">${DU.x('ft.cal', 'Calendar')} ›</a><a class="v2-btn v2-btn-o" href="matches.html?tab=table">${DU.x('ft.rank', 'Ranking')} ›</a></div></div>
    <div class="ft-grid">${card(lr, true)}${card(nx, false)}${tbl}</div></div></section>`;
})() : ''}

${mtnOn ? mtnHTML() : ''}
${(d.honoursCfg || {}).homeOn !== false && on('honours') !== false ? DU.honoursHTML(d, { cls: 'hon-home' }) : ''}

${d.homeTexts.videoOn && d.homeTexts.videoUrl && on('video') ? `<section class="hx-vidsec"><div class="hx-vid">
    <section class="promo-video" aria-label="${esc(t(d.homeTexts.videoTitle) || 'Dallas United')}">
      <video autoplay muted loop playsinline preload="auto" disablepictureinpicture disableremoteplayback controlslist="nodownload nofullscreen noremoteplayback" tabindex="-1" poster="${esc(d.homeTexts.videoImg || '')}" src="${esc(d.homeTexts.videoUrl)}"></video>
    </section>
    </div></section>` : ''}

${on('shop') && on('shopOpen') && slides.length ? `
  <section class="v2-sec v2-lt" data-slider>
    <div class="hx-side hx-kit"><div class="hx-kl"><span class="v2-kick cat">${esc(t(H.storeKick) || 'Official store')}</span><h2 class="v2-h2" data-kit-title aria-live="polite">${esc(t(slides[0].title))}</h2>${t(H.storeText) ? `<p>${esc(t(H.storeText))}</p>` : ''}<a class="v2-btn v2-btn-p" data-kit-buy href="${esc(slides[0].link || 'shop.html')}">${esc(t(H.storeBtn) || 'Buy now')}</a></div>
      <div class="v2-trk hx-ktr" data-trk data-kit>${slides.map((s, i) => `<a class="hx-kc${i ? '' : ' on'}" href="${esc(s.link || 'shop.html')}" data-kt="${esc(t(s.title))}">${pic(s.img)}<span>${esc(t(s.title))}</span></a>`).join('')}</div></div>
    <div class="v2-wrap"><div class="hx-foot">${arrows(DU.x('hx.prevK', 'Earlier products'), DU.x('hx.nextK', 'More products'))}${more('shop.html', esc(t(H.storeAll) || 'Go to online store'))}</div></div>
  </section>` : ''}

${show214 || showFd ? `
  <section class="v2-sec hx-mem${H.c214Big !== false ? ' own' : ''}"><div class="v2-wrap hx-mbs">
    ${show214 ? `<div class="hx-mb c214 reveal${H.c214Big !== false ? ' big' : ''}">${H.c214Bg ? `<span class="hx-bg c214-blur${bgk}">${pic(H.c214Bg)}</span>` : ''}<div class="c214-cw">${DU.memberCard({ type: 'club', no: H.c214CardNo || 214, name: H.c214CardName || 'Jordan Reyes', hood: H.c214CardHood || 'Oak Cliff, TX', since: H.c214CardSince || '2026-11-01' })}<span class="c214-hint">${DU.x('club.hint3', 'Move your mouse over the card to turn it')}</span></div>
      <div class="hx-mbx">${t(H.c214Kick) ? `<span class="v2-kick">${esc(t(H.c214Kick))}</span>` : ''}<h2 class="hx-mbh">${esc(t(H.c214Title))}</h2><p>${esc(t(H.c214Text))}</p><a class="v2-btn v2-btn-w" href="${esc(H.c214Link || '214-club.html')}">${esc(t(H.c214Btn) || 'Join now')}</a></div></div>` : ''}
    ${showFd ? `<div class="hx-mb fd reveal">${H.fdBg ? `<span class="hx-bg${bgk}">${pic(H.fdBg)}</span>` : ''}
      <div class="hx-mbx">${t(H.fdKick) ? `<span class="v2-kick gold">${esc(t(H.fdKick))}</span>` : ''}<h2 class="hx-mbh">${esc(t(H.fdTitle))}</h2><p>${esc(t(H.fdText))}</p><a class="v2-btn v2-btn-p" href="${esc(H.fdLink || 'founders.html')}">${esc(t(H.fdBtn) || 'Claim your number')}</a></div>
      ${fan(d.fdCards, H.fdImg || 'assets/img/card-founder-front.jpg', t(H.fdLabel) || 'Founders 500', t(H.fdSmall) || '')}</div>` : ''}
  </div></section>` : ''}${hhOn ? '</div>' : ''}`;

  DU.runCountdowns(DU.$('.ft-sec'));
  (() => { const sx = DU.$('[data-spx]'); if (!sx) return; const sl = DU.$$('.spx-s', sx); let i = 0;
    const go = (n) => { i = (n + sl.length) % sl.length; sl.forEach((s, k) => { s.hidden = k !== i; s.classList.toggle('on', k === i); }); };
    sx.addEventListener('click', (e) => { if (e.target.closest('.spx-next')) go(i + 1); else if (e.target.closest('.spx-prev')) go(i - 1); });
    // phones: swipe left / right to change player
    let x0 = null, y0 = 0;
    sx.addEventListener('touchstart', (e) => { x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; }, { passive: true });
    sx.addEventListener('touchend', (e) => { if (x0 == null) return; const dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0; x0 = null; if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.3) go(i + (dx < 0 ? 1 : -1)); }, { passive: true });
  })();
  (() => { const trk = DU.$('.hx-mrow'), dots = DU.$('[data-mdots]'); if (!trk || !dots) return;
    const draw = () => { const cards = [...trk.children]; if (!cards.length) return; const w = cards[0].getBoundingClientRect().width || 1; const i = Math.round(trk.scrollLeft / w), n = cards.length;
      const k = Math.min(5, n); let start = Math.max(0, Math.min(n - k, i - 2)); dots.innerHTML = Array.from({ length: k }, (_, j) => `<i class="${start + j === i ? 'on' : Math.abs(start + j - i) > 1 ? 'sm' : ''}"></i>`).join(''); };
    trk.addEventListener('scroll', () => requestAnimationFrame(draw), { passive: true }); addEventListener('resize', draw); setTimeout(draw, 300); })();
  DU.bindHonours(main);
  (() => { const m = DU.$('#hhMtn'); if (!m) return; if (!('IntersectionObserver' in window)) { m.classList.add('mtn-in-view'); return; } const io = new IntersectionObserver((e) => { if (e[0].isIntersecting) { m.classList.add('mtn-in-view'); io.disconnect(); } }, { threshold: 0.35 }); io.observe(m); })();
  DU.layout({ active: 'home', v2: true });
  if (DU.bindCards) DU.bindCards(main);
  if (hhOn && DU.homeHero) DU.homeHero(d, H);
  DU.zSlide(main);

  DU.$$('[data-slider]').forEach((root) => {
    const trk = DU.$('[data-trk]', root); if (!trk) return;
    DU.$$('[data-move]', root).forEach((b) => b.addEventListener('click', () => trk.scrollBy({ left: Number(b.dataset.move) * Math.max(280, trk.clientWidth * 0.7), behavior: 'smooth' })));
  });

  DU.nbLoop(DU.$('.nb-trk'));

  DU.$$('.hx-tc[data-play], .hx-lmb[data-play]').forEach((b) => b.addEventListener('click', () => DU.playVideo(d, b.dataset.play)));

  const hero = DU.$('[data-hero]');
  if (hero) {
    const n = heroPosts.length; let cur = 0, timer = null;
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let paused = reduce;
    const show = (i) => {
      cur = (i + n) % n;
      DU.$$('[data-hs]', hero).forEach((el) => el.classList.toggle('on', Number(el.dataset.hs) === cur));
      DU.$$('[data-ht]', hero).forEach((el) => { const yes = Number(el.dataset.ht) === cur; el.classList.toggle('on', yes); el.setAttribute('aria-hidden', String(!yes)); const a = el.querySelector('a'); if (a) a.tabIndex = yes ? 0 : -1; });
      const W = Math.min(3, innerWidth < 760 ? 1 : innerWidth < 1100 ? 2 : 3); hero.style.setProperty('--tw', W);
      const start = n > W ? Math.floor(cur / W) * W : 0;
      const win = n > W ? Array.from({ length: W }, (_, k) => (start + k) % n) : null;
      DU.$$('[data-tab]', hero).forEach((el) => { const k = Number(el.dataset.tab); const pos = win ? win.indexOf(k) : k; el.hidden = pos < 0; el.style.order = String(pos < 0 ? 9 : pos); });
      DU.$$('[data-tab]', hero).forEach((el) => { const yes = Number(el.dataset.tab) === cur; el.classList.remove('on'); el.setAttribute('aria-selected', String(yes)); if (yes) { void el.offsetWidth; el.classList.add('on'); } });
    };
    const arm = () => { clearTimeout(timer); if (!paused && n > 1) timer = setTimeout(() => { show(cur + 1); arm(); }, SECS * 1000); };
    DU.$$('[data-tab]', hero).forEach((b) => b.addEventListener('click', () => { show(Number(b.dataset.tab)); arm(); }));
    show(0); arm();
    let rz = null, lastW = innerWidth < 760 ? 1 : innerWidth < 1100 ? 2 : 3; addEventListener('resize', () => { clearTimeout(rz); rz = setTimeout(() => { const w = innerWidth < 760 ? 1 : innerWidth < 1100 ? 2 : 3; if (w !== lastW) { lastW = w; show(cur); arm(); } }, 150); });
  }

  const cdEl = DU.$('[data-cd]'), mrow = DU.$('.hx-mrow');
  if (cdEl) {
    let dd = d;
    const two = (x) => String(Math.max(0, x)).padStart(2, '0');
    const tick = () => {
      const nf = nextUp(dd); const lv = nf && (DU.liveFor(dd, nf) || nf.status === 'Live' || nf.status === 'Half-time');
      if (!nf) { cdEl.innerHTML = ''; return; }
      let ms = DU.dt(nf.date, nf.time) - Date.now();
      if (lv) { cdEl.innerHTML = `<span class="v2-kick">${DU.x('hx.nextL', 'Next match')}</span><div class="hx-cdlive"><span class="live-dot"></span>${tr('c.live')}</div>`; return; }
      if (ms <= 0) { cdEl.innerHTML = `<span class="v2-kick">${DU.x('hx.nextL', 'Next match')}</span><div class="hx-cdlive hx-today">${DU.x('hx.today', 'Match day')}</div>`; return; }
      const D = Math.floor(ms / 864e5); ms -= D * 864e5; const h = Math.floor(ms / 36e5); ms -= h * 36e5; const m = Math.floor(ms / 6e4); const s = Math.floor((ms - m * 6e4) / 1000);
      cdEl.innerHTML = `<span class="v2-kick">${DU.x('hx.nextL', 'Next match')}</span><div class="hx-cdn">${[[D, DU.x('hx.d', 'Days')], [h, DU.x('hx.h', 'Hrs')], [m, DU.x('hx.m', 'Min')], [s, DU.x('hx.s', 'Sec')]].map(([v, l]) => `<span class="n"><b>${two(v)}</b><small>${l}</small></span>`).join('<i>:</i>')}</div>`;
    };
    tick(); setInterval(tick, 1000);
    const centre = () => { const nx = mrow && DU.$('[data-next]', mrow); if (!nx) return; const r = nx.getBoundingClientRect(), rr = mrow.getBoundingClientRect(); mrow.scrollLeft += (r.left - rr.left) - Math.max(0, (rr.width - r.width) / 2); };
    requestAnimationFrame(centre); window.addEventListener('load', centre, { once: true });
    let lastKey = JSON.stringify([d.live, d.fixtures.map((f) => [f.id, f.status, f.du, f.op])]);
    const liveTick = () => {
      const x = DU.fresh(); if (!x || !x.live) return;
      const key = JSON.stringify([x.live, x.fixtures.map((f) => [f.id, f.status, f.du, f.op])]);
      const running = DU.LIVE_PERIODS.includes(x.live.period);
      if (key !== lastKey || running) { const keep = mrow.scrollLeft; lastKey = key; dd = x; mrow.innerHTML = matchCards(x); mrow.scrollLeft = keep; tick(); }
    };
    setInterval(liveTick, 5000);
    window.addEventListener('storage', liveTick);
  }

  const ig = DU.$('[data-ig]');
  const igWire = () => {
    if (!ig) return;
    const touch = matchMedia('(hover: none)').matches, still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const play = (a) => { const v = DU.$('video', a); if (!v || still) return; if (!v.src && v.dataset.src) v.src = v.dataset.src; a.classList.add('on'); const r = v.play(); if (r && r.catch) r.catch(() => a.classList.remove('on')); };
    const stop = (a) => { const v = DU.$('video', a); a.classList.remove('on'); if (v && !v.paused) v.pause(); };
    DU.$$('.hx-igt.has-v', ig).forEach((a) => {
      const v = DU.$('video', a);
      if (v) v.addEventListener('error', () => { a.classList.remove('has-v', 'on'); v.remove(); });
      if (!touch) { a.addEventListener('mouseenter', () => play(a)); a.addEventListener('mouseleave', () => stop(a)); a.addEventListener('focus', () => play(a)); a.addEventListener('blur', () => stop(a)); }
    });
    if (touch && 'IntersectionObserver' in window && !still) {
      const io = new IntersectionObserver((es) => es.forEach((e) => (e.intersectionRatio > 0.7 ? play(e.target) : stop(e.target))), { threshold: [0, 0.7, 1] });
      DU.$$('.hx-igt.has-v', ig).forEach((a) => io.observe(a));
    }
  };
  if (ig && H.igFeed) {
    fetch(H.igFeed).then((r) => r.json()).then((j) => {
      const list = Array.isArray(j) ? j : (j.posts || j.data || j.media || []);
      const items = list.map((p) => {
        const type = String(p.kind || p.mediaType || p.media_type || '').toUpperCase();
        const sizes = p.sizes || {};
        const isV = type === 'VIDEO' || type === 'REEL';
        const still = p.image || p.thumbnailUrl || p.thumbnail_url || (sizes.medium && sizes.medium.mediaUrl) || (sizes.large && sizes.large.mediaUrl) || (!isV ? (p.mediaUrl || p.media_url) : '');
        const video = p.video != null ? p.video : (isV ? (p.mediaUrl || p.media_url || '') : '');
        const kind = p.kind || (type === 'CAROUSEL_ALBUM' ? 'carousel' : (isV ? 'video' : 'image'));
        return { image: still, video, kind, caption: p.prunedCaption || p.caption || '', link: p.permalink || p.link || '', likes: p.likes != null ? p.likes : p.like_count, comments: p.comments != null ? p.comments : p.comments_count, date: p.date || p.timestamp || '' };
      }).filter((p) => p.image || p.video).slice(0, 20);
      if (items.length) { ig.innerHTML = igPages(items); ig.scrollLeft = 0; igWire(); }
      if (j.username) DU.$('[data-ig-user]').textContent = j.username;
      if (j.avatar) { const av = DU.$('.hx-igav'); if (av) av.src = j.avatar; }
      const fmtN = (n) => (n >= 1e6 ? `${(n / 1e6).toFixed(1).replace(/\.0$/, '')}M` : n >= 1e4 ? `${(n / 1e3).toFixed(1).replace(/\.0$/, '')}K` : Number(n).toLocaleString());
      const st = [[j.mediaCount ?? j.media_count, 'posts'], [j.followers ?? j.followers_count, 'followers'], [j.following ?? j.follows_count, 'following']].filter(([n]) => n != null);
      if (st.length) { const box = DU.$('[data-ig-st]'); if (box) box.innerHTML = st.map(([n, l]) => `<span><b>${fmtN(n)}</b><small>${l}</small></span>`).join(''); }
    }).catch(() => {  });
  }
  igWire();
  if (ig) {
    const igIdx = () => Math.round(ig.scrollLeft / Math.max(1, ig.clientWidth));
    const igArr = () => { const n = ig.children.length, i = igIdx(); DU.$$('[data-igm]').forEach((b) => { b.hidden = n < 2 || (b.dataset.igm === '-1' && i <= 0); b.disabled = false; }); };
    DU.$$('[data-igm]').forEach((b) => b.addEventListener('click', () => { const n = ig.children.length, i = igIdx(), dir = Number(b.dataset.igm); const to = (i + dir + n) % n; ig.scrollTo({ left: to * ig.clientWidth, behavior: 'smooth' }); }));
    ig.addEventListener('scroll', () => requestAnimationFrame(igArr), { passive: true });
    new MutationObserver(igArr).observe(ig, { childList: true }); igArr();
  }

  const pv = DU.$('.promo-video video');
  if (pv) {
    pv.muted = true; pv.defaultMuted = true;
    const go = () => { const p = pv.play(); if (p && p.catch) p.catch(() => {}); };
    pv.addEventListener('pause', () => { if (!document.hidden) go(); });
    pv.addEventListener('ended', go);
    document.addEventListener('visibilitychange', () => { if (!document.hidden) go(); });
    ['contextmenu', 'click', 'dblclick'].forEach((e) => pv.addEventListener(e, (ev) => ev.preventDefault()));
    go();
  }
  DU.$$('#main video').forEach((v) => { if (v === pv) return; v.muted = true; v.loop = true; v.playsInline = true; v.setAttribute('playsinline', ''); const p = v.play(); if (p && p.catch) p.catch(() => {}); });

  const tb = DU.$('[data-table-body]');
  if (tb) {
    const setTable = (k) => { tb.innerHTML = `<p class="hx-sttitle">${esc(d.table[k].title)}</p>${DU.standingsTable(d.table[k].rows, true)}`; DU.$$('[data-table]').forEach((b) => { b.setAttribute('aria-pressed', String(b.dataset.table === k)); b.setAttribute('aria-selected', String(b.dataset.table === k)); }); };
    DU.$$('[data-table]').forEach((b) => b.addEventListener('click', () => setTable(b.dataset.table)));
    setTable('league');
  }

  const kit = DU.$('[data-kit]');
  if (kit) {
    const title = DU.$('[data-kit-title]'), buy = DU.$('[data-kit-buy]');
    const cards = DU.$$('.hx-kc', kit);
    let curK = 0;
    const pick = () => {
      const x0 = kit.getBoundingClientRect().left;
      let best = 0, bd = Infinity;
      cards.forEach((c, i) => { const dist = Math.abs(c.getBoundingClientRect().left - x0); if (dist < bd) { bd = dist; best = i; } });
      if (kit.scrollLeft + kit.clientWidth >= kit.scrollWidth - 4 && bd > 8) best = cards.length - 1;
      if (best === curK) return; curK = best;
      cards.forEach((c, i) => c.classList.toggle('on', i === best));
      title.textContent = cards[best].dataset.kt; buy.href = cards[best].getAttribute('href');
    };
    kit.addEventListener('scroll', () => requestAnimationFrame(pick), { passive: true });
  }
})();
