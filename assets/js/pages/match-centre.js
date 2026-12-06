(function () {
  if (DU.soonPage()) return;
  const tr = DU.tr, esc = DU.esc;
  const main = DU.$('#main');
  const BALL = DU.lu('ball');
  const SWAP = DU.lu('repeat', 'mcq-swap');
  let hadVideo = null;

  function build() {
    const d = DU.fresh();
    const L = d.live;
    const id = DU.param('id');
    const lf = d.fixtures.find((x) => x.id === L.fixtureId);
    const lfOk = lf && (L.running || L.period !== 'Pre-match' || DU.dt(lf.date, lf.time).getTime() > Date.now() - 2.5 * 36e5);
    const f = (id && d.fixtures.find((x) => x.id === id)) || (lfOk ? lf : null) || DU.nextFixture(d) || d.fixtures[0];
    const lv = DU.liveFor(d, f);
    const ranLive = f.id === L.fixtureId && L.period !== 'Pre-match';
    const [a, b] = DU.teams(f);
    const du = ranLive ? L.du : f.du, op = ranLive ? L.op : f.op;
    const sa = f.ha === 'Home' ? du : op, sb = f.ha === 'Home' ? op : du;
    const done = f.status === 'Full time' || (L.period === 'Full time' && ranLive);
    const upcoming = !lv && !done;
    const scorers = ranLive ? DU.liveScorers(L.events) : (f.scorers ? f.scorers.split(',').map((x) => x.trim()).filter(Boolean) : []);
    const theirScorers = !ranLive && f.oppScorers ? f.oppScorers.split(',').map((x) => x.trim()).filter(Boolean) : [];
    const usSide = f.ha === 'Home' ? 'a' : 'b';
    const goalsFor = (side) => (side === usSide ? scorers : theirScorers);

    const row = (name, side, sc) => `<div class="mcx-team"><span class="mcx-crest">${DU.crestFor(name, f, 'mcx-crest-i')}</span><span class="mcx-name">${esc(name)}</span><span class="mcx-score">${upcoming ? '' : esc(sc || 0)}</span>
      ${goalsFor(side).length ? `<ul class="mcx-goals">${goalsFor(side).map((x) => `<li>${BALL} ${esc(x)}</li>`).join('')}</ul>` : ''}</div>`;
    const comp = f.comp === 'League' ? [d.settings.leagueShort || d.settings.league, d.settings.leagueDivision].filter(Boolean).join(' ') : DU.compName(f.comp);
    const longDate = (() => { const o = Object.fromEntries(DU.dt(f.date).toLocaleDateString(DU.locale(), { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }).length ? new Intl.DateTimeFormat(DU.locale(), { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }).formatToParts(DU.dt(f.date)).map((p) => [p.type, p.value]) : []); return `${o.weekday} ${o.day} ${o.month} ${o.year}`; })();
    const pill = lv ? `<span class="mcx-pill is-live"><span class="live-dot"></span>${tr('c.live')} · ${esc(lv.label)}</span>` : done ? `<span class="mcx-pill">${tr('c.fullTime')}</span>` : `<span class="mcx-pill is-soon">${DU.x('mc.koS', 'KO')} ${esc(DU.fmtTime(f.time))}</span>`;
    const cdBox = upcoming ? `<div class="mcx-cd" data-mcd data-ts="${DU.dt(f.date, f.time).getTime()}"><div><b data-u="d">0</b><small>${DU.x('hx.d', 'Days')}</small></div><div><b data-u="h">0</b><small>${DU.x('hx.h', 'Hrs')}</small></div><div><b data-u="m">0</b><small>${DU.x('hx.m', 'Min')}</small></div><div><b data-u="s">0</b><small>${DU.x('hx.s', 'Sec')}</small></div></div>` : '';
    const kick = lv ? `<span class="mr-dot"></span>${tr('c.live')} · ${esc(lv.label)}` : done ? tr('c.fullTime') : `${DU.x('mc.koS', 'KO')} ${esc(DU.fmtTime(f.time))}`;
    const gl = [goalsFor('a'), goalsFor('b')].flat();


    const link = lv || f.status === 'Live' || f.status === 'Half-time' ? f.stream : done ? (f.replay || f.stream) : '';
    const vid = DU.on('liveStream', d) && link && DU.ytEmbed(link) ? link : '';
    const player = vid ? DU.ytPlayer(vid).replace('autoplay=1', lv ? 'autoplay=1&mute=1' : 'autoplay=0') : '';
    const video = vid ? `<section class="mcv" aria-label="${DU.x('mc.vidL', 'Match video')}"><div class="v2-wrap">
        <div class="mcv-head"><h2 class="v2-h2">${esc(a)} <span class="mcv-vs">vs</span> ${esc(b)}</h2>${lv ? `<span class="mcx-pill is-live"><span class="live-dot"></span>${tr('c.live')}${lv.label ? ` · ${esc(lv.label)}` : ''}</span>` : `<span class="mcx-pill">${DU.x('mc.full', 'Full match')}</span>`}</div>
        <div class="mcv-frame" data-video>${player}</div></div></section>` : '';

    const lu = DU.lineupFor(d, f);
    const everyone = [...lu.xi, ...lu.subs];
    const byId = (pid) => d.people.find((p) => p.id === pid);
    const evs = ranLive ? (L.events || []) : (Array.isArray(f.events) ? f.events : []);
    const goalMins = (p) => {
      if (ranLive || evs.some((e) => e.kind === 'goal' && e.pid)) return evs.filter((e) => e.kind === 'goal' && e.dd && e.pid === p.id && !e.og).map((e) => `${e.min}’${e.pen ? ' (P)' : ''}`);
      return scorers.filter((s) => s.toLowerCase().startsWith(String(p.last || '').toLowerCase())).map((s) => (s.match(/\d+\s*(\+\s*\d+)?/) || [''])[0].replace(/\s/g, '')).filter(Boolean).map((m) => `${m}’`);
    };
    const chip = (ico, txt, cls) => `<span class="mcq-chip ${cls || ''}">${ico}${esc(txt)}</span>`;
    const CHEV_OUT = '<svg class="lnp-chev out" viewBox="0 0 24 24" aria-hidden="true"><path d="M15 18l-6-6 6-6"/></svg>';
    const CHEV_IN = '<svg class="lnp-chev in" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 18l6-6-6-6"/></svg>';
    const pRow = (p) => {
      const off = evs.find((e) => e.kind === 'sub' && e.pid === p.id), on = evs.find((e) => e.kind === 'sub' && e.pin === p.id);
      const chips = [
        ...goalMins(p).map((m) => `<span class="lnp-e">${BALL}${esc(m)}</span>`),
        ...evs.filter((e) => e.kind === 'card' && e.pid === p.id).map((e) => `<span class="lnp-e"><i class="mcq-card ${e.color === 'r' ? 'r' : 'y'}"></i>${esc(e.min)}’</span>`),
        ...(off ? [`<span class="lnp-e">${CHEV_OUT}${esc(off.min)}’</span>`] : []),
        ...(on ? [`<span class="lnp-e">${CHEV_IN}${esc(on.min)}’</span>`] : [])
      ];
      return `<li class="lnp-p"><span class="lnp-pic">${p.img ? `<img src="${esc(p.img)}" alt="" loading="lazy">` : DU.ourCrest('lnp-crest')}</span><span class="lnp-in"><span class="lnp-no">${esc(String(p.no).padStart(2, '0'))}</span>
        <span class="lnp-nm"><b>${esc(p.first ? `${p.first} ` : '')}${esc(p.last)}${lu.roles.captain === p.id ? ' <abbr class="mcq-c" title="Captain">C</abbr>' : ''}</b>${chips.length ? `<span class="lnp-evs">${chips.join('')}</span>` : ''}</span></span></li>`;
    };
    void everyone;
    const squad = `<div class="lnp">
        <h2 class="lnp-title">${DU.x('mc.lineup', 'Line-up')}</h2>
        <div class="lnp-team"><span>Dallas United</span>${lu.formation ? `<small>${DU.x('mc.formation', 'Formation')} ${esc(lu.formation)}</small>` : ''}</div>
        <h3 class="lnp-h">${DU.x('mc.xi2', 'Starting eleven')}</h3><ul class="lnp-list">${lu.xi.map(pRow).join('')}</ul>
        <h3 class="lnp-h">${DU.x('match-centre.2', 'Substitutes')}</h3>${lu.subs.length ? `<ul class="lnp-list">${lu.subs.map(pRow).join('')}</ul>` : `<p class="mcq-empty">${DU.x('mc.tba', 'To be announced.')}</p>`}
        ${lu.coach ? `<p class="lnp-coach">${DU.x('mc.coach', 'Head coach')}: <b>${esc(lu.coach.first)} ${esc(lu.coach.last)}</b></p>` : ''}</div>`;

    const parseList = (txt) => String(txt || '').split(',').map((x) => x.trim()).filter(Boolean).map((x) => { const m = x.match(/(\d+)\s*(\+\s*\d+)?\s*[’']?/); return { min: m ? m[0].replace(/[’'\s]/g, '') : '', who: x.replace(/\(?\d+\s*(\+\s*\d+)?\s*[’']?\)?/, '').replace(/\(P\)/i, '').trim(), pen: /\(P\)/i.test(x) }; });
    const tl = evs.length ? evs.slice() : !ranLive && (scorers.length || theirScorers.length) ? [...parseList(f.scorers).map((g) => ({ kind: 'goal', dd: 1, min: g.min, who: g.who, pen: g.pen })), ...parseList(f.oppScorers).map((g) => ({ kind: 'goal', od: 1, min: g.min, who: g.who, pen: g.pen }))] : [];
    const minOf = (e) => { const m = String(e.min || '').match(/(\d+)(?:\+(\d+))?/); return m ? Number(m[1]) + (m[2] ? Number(m[2]) / 100 : 0) : -1; };
    tl.sort((x, y) => minOf(y) - minOf(x));
    const ours = (e) => e.kind === 'goal' ? !!e.dd : e.kind === 'card' || e.kind === 'sub' ? !e.od : null;
    const who = (e) => { const p = e.pid && byId(e.pid); return p ? `${p.first ? `${p.first} ` : ''}${p.last}` : (e.who || ''); };
    const tlRow = (e) => {
      const side = ours(e); const pin = e.pin && byId(e.pin);
      let ico = '', title = '', sub = '';
      if (e.kind === 'goal') { ico = `<span class="mct-ic goal">${BALL}</span>`; title = e.og ? DU.x('mc.og', 'Own goal') : (who(e) || (side ? 'Dallas United' : f.opp)); sub = `${DU.x('mc.goal', 'Goal')}${e.pen ? ` · ${DU.x('mc.pen', 'Penalty')}` : ''}`; }
      else if (e.kind === 'card') { ico = `<span class="mct-ic"><i class="mcq-card ${e.color === 'r' ? 'r' : 'y'}"></i></span>`; title = who(e); sub = e.color === 'r' ? DU.x('mc.red', 'Red card') : DU.x('mc.yellow', 'Yellow card'); }
      else if (e.kind === 'sub') { ico = `<span class="mct-ic sub">${SWAP}</span>`; title = pin ? `${pin.first ? `${pin.first} ` : ''}${pin.last}` : who(e); sub = `${DU.x('mc.on', 'On')}${pin ? ` · ${DU.x('mc.offFor', 'off')}: ${esc(who(e))}` : ''}`; }
      else { return `<li class="mct-row mid"><span class="mct-min">${esc(e.min ? `${e.min}’` : '')}</span><span class="mct-note">${esc(e.text || '')}</span></li>`; }
      return `<li class="mct-row ${side ? 'us' : 'them'}"><span class="mct-min">${esc(e.min ? `${String(e.min).replace(/[’']/g, '')}’` : '')}</span><div class="mct-ev">${ico}<span><b>${esc(title)}</b><small>${sub}</small></span></div></li>`;
    };
    const timeline = `<div class="mcq-card-box mct-box"><div class="mcq-head"><h3>${DU.x('mc.tlH', 'Timeline')}</h3></div>${tl.length ? `<div class="mct-teams"><span>${esc(DU.teams(f)[f.ha === 'Home' ? 0 : 1])}</span><span>${esc(f.opp)}</span></div><ol class="mct-list">${tl.map(tlRow).join('')}</ol>` : `<p class="mcq-empty">${DU.x('mc.noEv', 'No events yet.')}</p>`}</div>`;
    const dayPane = squad;
    void timeline;

    const ev2 = tl.slice().sort((x, y) => minOf(x) - minOf(y));
    const goalsTxt = (list) => list.filter((e) => e.kind === 'goal').map((e) => `${who(e) || (ours(e) ? 'Dallas United' : f.opp)} ${String(e.min || '').replace(/[’']/g, '')}’`).join(', ');
    const duG = sa === undefined ? 0 : (f.ha === 'Home' ? sa : sb) || 0, opG = (f.ha === 'Home' ? sb : sa) || 0;
    const result = duG > opG ? 'win' : duG < opG ? 'loss' : 'draw';
    const PK = DU.pens(f), pkOn = PK && (PK.us || PK.them);
    const htS = DU.htScore(f), htDu = htS ? (f.ha === 'Home' ? htS[0] : htS[1]) : null, htOp = htS ? (f.ha === 'Home' ? htS[1] : htS[0]) : null;
    const autoTitle = pkOn && result === 'draw' ? (PK.won ? `Dallas United beat ${f.opp} on penalties` : `${f.opp} edge Dallas United on penalties`) : result === 'win' ? `Dallas United beat ${f.opp} ${Math.max(duG, opG)}-${Math.min(duG, opG)}` : result === 'loss' ? `${f.opp} edge Dallas United ${Math.max(duG, opG)}-${Math.min(duG, opG)}` : `Dallas United and ${f.opp} share the points, ${duG}-${opG}`;
    const ourGoals = goalsTxt(ev2.filter((e) => ours(e) === true)), theirGoals = goalsTxt(ev2.filter((e) => ours(e) === false));
    const cards = ev2.filter((e) => e.kind === 'card').length;
    const autoText = [`${done ? 'Full time' : 'Report'} at ${f.venue || (f.ha === 'Home' ? 'home' : 'their ground')} in the ${comp}: Dallas United ${duG}, ${f.opp} ${opG}.`, htS ? `It was ${htDu}–${htOp} at half-time.` : '', ourGoals ? `Dallas United scored through ${ourGoals}.` : duG ? '' : 'Dallas United did not score.', theirGoals ? `${f.opp} scored through ${theirGoals}.` : '', cards ? `There ${cards === 1 ? 'was 1 card' : `were ${cards} cards`} shown.` : '', pkOn ? (done ? `It finished ${duG}–${opG}, so the game went to a penalty shootout. ${PK.won ? `Dallas United won it ${PK.usN}–${PK.themN}` : PK.usN === PK.themN ? `It ended ${PK.usN}–${PK.themN}` : `${f.opp} won it ${PK.themN}–${PK.usN}`}, scoring ${PK.usN} of ${PK.us.length} penalties.` : `The game is in a penalty shootout: Dallas United ${PK.usN}, ${f.opp} ${PK.themN}.`) : ''].filter(Boolean).join(' ');
    const rTitle = f.reportTitle || autoTitle, rText = f.report || autoText;
    const reportPane = `<article class="mcr"><span class="v2-kick">${DU.x('mc.reportK', 'Match report')}</span><h2 class="mcr-t">${esc(rTitle)}</h2><p class="mcr-meta">${esc(longDate)} · ${esc(comp)}</p>${String(rText).split(/\n+/).map((x) => `<p>${esc(x)}</p>`).join('')}</article>`;
    const watchPane = vid ? `<div class="mcv-frame" data-video>${player}</div>` : `<p class="mcq-empty">${DU.x('mc.noVid', 'No video for this match yet.')}</p>`;

    const form = DU.sortFx(d.fixtures).filter((g) => g.status === 'Full time' && g.id !== f.id).slice(-3).reverse();
    const previewPane = `<div class="mcp"><div class="mcq-card-box"><div class="mcq-head"><h3>${DU.x('mc.formH', 'Our recent matches')}</h3></div>${form.length ? `<ul class="mcp-list">${form.map((g) => { const [ga, gb] = DU.teams(g), [x1, x2] = DU.score(g); return `<li class="mcp-r"><span class="mcp-d">${esc(DU.fmtDay(g.date))}</span><span class="mcp-m"><span class="mcp-a">${esc(ga)}</span><b class="mcp-s">${esc(x1)} - ${esc(x2)}</b><span class="mcp-b">${esc(gb)}</span></span></li>`; }).join('')}</ul>` : `<p class="mcq-empty">${DU.x('mc.noForm', 'No matches played yet.')}</p>`}</div>
      <div class="mcq-card-box"><div class="mcq-head"><h3>${DU.x('mc.infoH', 'Match info')}</h3></div><ul class="mcp-list"><li><span>${DU.x('mc.compL', 'Competition')}</span><b>${esc(comp)}</b></li><li><span>${DU.x('mc.dateL', 'Date')}</span><b>${esc(longDate)}</b></li><li><span>${DU.x('mc.koL', 'KO')}</span><b>${esc(DU.fmtTime(f.time))}</b></li>${f.venue ? `<li><span>${DU.x('mc.venue', 'Stadium')}</span><b>${esc(f.venue)}</b></li>` : ''}</ul><a class="v2-btn v2-btn-o" href="matches.html?tab=standings">${tr('h.standings')}</a></div></div>`;
    const usS = f.ha === 'Home' ? 'a' : 'b', themS = usS === 'a' ? 'b' : 'a';
    const tlEv = tl.filter((e) => ['goal', 'sub', 'card'].includes(e.kind) && e.min).map((e) => ({ min: String(e.min).match(/\d+/) ? String(e.min).match(/\d+/)[0] : 0, side: ours(e) ? usS : themS, kind: e.kind, red: e.color === 'r', label: who(e) }));
    const panel = DU.mHero({ d, f, picKey: 'matchCentre', cls: 'mch-mc mcx-panel', h1: `Match Centre: ${a} vs ${b}`,
      kicker: `${lv ? `<span class="live-dot"></span>${tr('c.live')} · ${esc(lv.label)}` : done ? tr('c.fullTime') : `${DU.x('mc.koS', 'KO')} ${esc(DU.fmtTime(f.time))}`} · ${esc(comp)}`,
      score: upcoming ? null : [sa, sb],
      when: `${esc(longDate)}${f.venue ? ` · ${esc(f.venue)}` : ''}`,
      scorers: upcoming ? '' : (() => { const sA = goalsFor('a'), sB = goalsFor('b'); return sA.length || sB.length ? `<div class="mch-gl"><ul>${sA.map((x) => `<li>${esc(x)}</li>`).join('')}</ul><span class="mch-gli">${BALL}</span><ul>${sB.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div>` : ''; })(),
      sub: upcoming ? '' : (() => { const ht = DU.htScore(f), pl = DU.pensLine(f); const bits = [ht && (done || (L.period !== '1st half' || !ranLive)) ? `<span>${DU.x('mc.htS', 'HT')} ${esc(ht[0])}–${esc(ht[1])}</span>` : '', pl ? `<span class="mch-pk">${esc(pl)}</span>` : ''].filter(Boolean); return bits.length ? `<div class="mch-sub">${bits.join('')}</div>` : ''; })(),
      below: upcoming ? DU.cdHTML(f) : DU.pensHTML(f, 'pk-hero'),
      timeline: upcoming ? '' : DU.matchTimeline(f, tlEv) });
    return { f, a, b, panel, upcoming, reportPane, dayPane, watchPane, previewPane, hasVideo: !!vid, lv: !!lv };
  }

  let tab = 'report';
  const tabsFor = (x) => (x.upcoming ? [] : [['report', DU.x('mc.tReport', 'Match report')], ['day', DU.x('mc.tDay', 'Match day')], ['watch', x.lv ? DU.x('mc.tLive', 'Watch live') : DU.x('mc.tWatch', 'Watch')]]);
  const pane = (x) => (x.upcoming ? x.previewPane : tab === 'day' ? x.dayPane : tab === 'watch' ? x.watchPane : x.reportPane);
  let cdTimer = null;
  let cdRun = null;
  function tickCd() {
    clearInterval(cdRun); cdRun = DU.runCountdowns(DU.$('.mch'));
  }
  function tickCdOld() {
    const el = DU.$('[data-mcd]'); if (!el) return;
    const ms = Math.max(0, Number(el.dataset.ts) - Date.now()), set = (u, v) => { const n = el.querySelector(`[data-u="${u}"]`); if (n) n.textContent = String(v).padStart(2, '0'); };
    set('d', Math.floor(ms / 864e5)); set('h', Math.floor(ms / 36e5) % 24); set('m', Math.floor(ms / 6e4) % 60); set('s', Math.floor(ms / 1e3) % 60);
  }
  function render(partial) {
    const x = build();
    if (partial && DU.$('.mcx-panel') && tab !== 'watch') {
      const tmp = document.createElement('div'); tmp.innerHTML = x.panel; DU.$('.mcx-panel').replaceWith(tmp.firstElementChild);
      const pp = DU.$('[data-pane]'); if (pp) pp.innerHTML = pane(x);
      tickCd(); return;
    }
    if (x.upcoming) tab = 'report';
    const tabs = tabsFor(x);
    main.innerHTML = `
    ${DU.oldHeaders(DU.fresh()) ? `<section class="mcx mcx2">
      <div class="mcx-photo">${DU.media(x.f.img || DU.pic('matches.heroImg', 'assets/img/matchday-stadium.jpg'), 'alt=""')}</div><div class="mcx-shade"></div>
      <div class="mcx-in"><h1 class="sr-only">Match Centre: ${esc(x.a)} vs ${esc(x.b)}</h1>${x.panel}</div>
    </section>` : x.panel}
    ${tabs.length ? `<div class="mct-bar"><div class="v2-wrap mct-tabs" role="tablist">${tabs.map(([k, l]) => `<button type="button" role="tab" data-tab="${k}" aria-selected="${tab === k}">${esc(l)}</button>`).join('')}</div></div>` : ''}
    <section class="mcb"><div class="v2-wrap" data-pane>${pane(x)}</div></section>
    ${photos(x.f)}
    ${h2h(x.f)}
    ${DU.on('dutv', DU.fresh()) ? `<div class="tvp">${DU.tvRow({ title: DU.x('matches.hl', 'Match highlights'), list: DU.highlightsFor(DU.fresh(), x.f), more: true })}</div>` : ''}`;
    DU.bindTvRows(main, DU.fresh());
    DU.$$('[data-ph]', main).forEach((b) => b.addEventListener('click', () => DU.photoViewer(x.f.photos || [], Number(b.dataset.ph))));
    main.querySelectorAll('[data-tab]').forEach((b) => b.addEventListener('click', () => { tab = b.dataset.tab; render(); }));
    tickCd(); void cdTimer;
  }
  function photos(f) {
    const L = (f.photos || []).filter(Boolean).slice(0, 12); if (!L.length) return '';
    return `<section class="mph" aria-label="${DU.x('ph.title', 'Match photos')}"><div class="v2-wrap"><div class="mph-top"><h2 class="mph-h">${DU.x('ph.title', 'Match photos')}</h2><span class="mph-n">${L.length} ${DU.x('ph.n', 'photos')}</span></div>
      <div class="mph-strip">${L.map((src, i) => `<button type="button" class="mph-i" data-ph="${i}" aria-label="${DU.x('ph.open', 'Open photo')} ${i + 1}">${DU.media(src, 'alt="" loading="lazy"')}</button>`).join('')}</div></div></section>`;
  }
  function h2h(f) {
    const d = DU.fresh();
    const past = DU.sortFx(d.fixtures.filter((g) => g.id !== f.id && DU.sameTeam(g.opp, f.opp) && g.status === 'Full time')).reverse();
    const w = past.filter((g) => +g.du > +g.op).length, l = past.filter((g) => +g.du < +g.op).length, dr = past.length - w - l;
    const crestUs = DU.ourCrest('h2h-cr'), crestThem = DU.oppCrest(f, 'h2h-cr');
    return `<section class="h2h"><div class="v2-wrap">
      <h2 class="h2h-t">${DU.x('h2h.t', 'Head to head')}</h2>
      <div class="h2h-sum"><div class="h2h-side">${crestUs}<span>Dallas United</span></div>
        <div class="h2h-n"><div><b>${w}</b><small>${DU.x('h2h.w', 'Wins')}</small></div><div><b>${dr}</b><small>${DU.x('h2h.d', 'Draws')}</small></div><div><b>${l}</b><small>${DU.x('h2h.l', 'Losses')}</small></div></div>
        <div class="h2h-side">${crestThem}<span>${esc(f.opp)}</span></div></div>
      ${past.length ? `<ul class="h2h-list">${past.slice(0, 5).map((g) => { const [a, b] = DU.teams(g), [x1, x2] = DU.score(g); const r = +g.du > +g.op ? 'w' : +g.du < +g.op ? 'l' : 'd';
        return `<li><span class="h2h-d">${esc(DU.dt(g.date).toLocaleDateString(DU.locale(), { day: 'numeric', month: 'short', year: 'numeric' }))}</span><span class="h2h-m">${esc(a)} <b>${esc(x1)} – ${esc(x2)}</b> ${esc(b)}</span><span class="ps-r ${r}">${r.toUpperCase()}</span>${DU.on('matchCentre', d) ? `<a class="v2-more" href="match-centre.html?id=${encodeURIComponent(g.id)}">${DU.x('h2h.view', 'View')}</a>` : ''}</li>`; }).join('')}</ul>`
        : `<p class="h2h-none">${DU.x('h2h.first', 'This is the first time we play')} ${esc(f.opp)}.</p>`}
    </div></section>`;
  }
  render();
  DU.layout({ active: 'matches', v2: true });
  let last = '';
  setInterval(() => { const d = DU.fresh(); if (!(d.live.running || DU.LIVE_PERIODS.includes(d.live.period))) return; const key = JSON.stringify([d.live.du, d.live.op, d.live.period, (d.live.events || []).length, (d.fixtures.find((g) => g.id === d.live.fixtureId) || {}).pensUs, (d.fixtures.find((g) => g.id === d.live.fixtureId) || {}).pensThem, Math.floor((DU.liveFor(d, d.fixtures.find((g) => g.id === d.live.fixtureId)) || {}).minute || 0)]); if (key === last) return; last = key; render(true); }, 5000);
  window.addEventListener('storage', () => render(true));
})();
