(function () {
  if (DU.soonPage()) return;
  let d = DU.store.get(); const tr = DU.tr, esc = DU.esc;
  const main = DU.$('#main');
  const asked = DU.param('tab');
  const state = { tab: ({ calendar: 'fixtures', results: 'results', standings: 'table', table: 'table', fixtures: 'fixtures' })[asked] || 'fixtures', comp: 'All', month: 'all', table: 'league' };
  if (state.tab === 'table' && !DU.on('standings', d)) state.tab = 'fixtures';
  let tick = null;

  const all = () => DU.sortFx(d.fixtures || []);
  const isLive = (f) => !!DU.liveFor(d, f);
  const past = (f) => DU.dt(f.date, f.time).getTime() < Date.now() - 2.5 * 36e5;
  const isDone = (f) => f.status === 'Full time';
  const results = () => all().filter(isDone);
  const upcoming = () => all().filter((f) => !isDone(f) && (isLive(f) || f.status === 'Live' || f.status === 'Half-time' || !past(f)));
  const focusFx = () => all().find(isLive) || DU.nextFixture(d) || upcoming()[0];
  const ours = (f) => (f.ha === 'Home' ? [Number(f.du || 0), Number(f.op || 0)] : [Number(f.du || 0), Number(f.op || 0)]);
  const wdl = (f) => { const [u, t] = ours(f); return u > t ? 'W' : u < t ? 'L' : 'D'; };
  const badge = (r) => `<span class="mx-wdl mx-${r}">${r}</span>`;
  const mcOn = () => DU.on('matchCentre', d);
  const mcHref = (f) => `match-centre.html?id=${encodeURIComponent(f.id)}`;
  const calHref = (list) => DU.icsHref(list.map(DU.fxEvent));
  const ic = {
    play: '<svg viewBox="0 0 24 24" aria-hidden="true"><polygon points="7 4 20 12 7 20 7 4"/></svg>',
    centre: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect width="18" height="18" x="3" y="3" rx="2"/><path d="M3 9h18M9 21V9"/></svg>',
    cal: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M3 10h18M8 2v4M16 2v4"/></svg>',
    info: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/></svg>',
    cup: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6M18 9h1.5a2.5 2.5 0 0 0 0-5H18M4 22h16M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22M18 2H6v7a6 6 0 0 0 12 0V2Z"/></svg>',
    sort: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 6h10M3 12h7M3 18h4M18 5v14M15 16l3 3 3-3"/></svg>'
  };
  const compIcon = (c) => (c === 'League' ? DU.leagueBadge('League', 'mr-lg') : (DU.pic('brand.cupLogo', '') ? DU.leagueBadge(c, 'mr-lg') : `<span class="mr-cupic" title="${esc(DU.compName(c))}">${ic.cup}</span>`));
  const hlFor = (f) => (DU.on('dutv', d) ? DU.highlightsFor(d, f)[0] : null);

  const heroHTML = () => {
    const f = focusFx();
    if (!f && !DU.oldHeaders(d)) return DU.titleHero(d, 'matches.thT', 'DU 2026/27 fixtures', '', false, 'matches');
    if (!f) return `<section class="mr-hero"><div class="mr-heroin v2-wrap"><h1 class="mr-h1">${tr('m.title')}</h1></div></section>`;
    const [a, b] = DU.teams(f), lv = DU.liveFor(d, f), [sa, sb] = DU.score(f);
    const latest = results().filter(isDone).slice(-3).reverse();
    if (!DU.oldHeaders(d)) {
      const btns = `<div class="mch-btns">${lv && f.stream ? `<button type="button" class="v2-btn v2-btn-p" data-watch-live>${ic.play}${DU.x('matches.watchLive', 'Watch live')}</button>` : ''}${mcOn() ? `<a class="v2-btn v2-btn-p" href="${mcHref(f)}">${tr('c.matchCentre')}</a>` : ''}${lv ? '' : `<a class="v2-btn v2-btn-o" href="${calHref([f])}" download="dallas-united-match.ics">${DU.x('mh.cal', 'Add to calendar')}</a>`}</div>`;
      const hero = DU.mHero({ d, f, picKey: 'matches', h1: tr('m.title'), cls: 'mch-matches',
        kicker: lv ? `<span class="mr-dot"></span>${tr('c.live')} · ${esc(lv.label)}` : `${DU.x('matches.nextK', 'Next match')} · ${esc(DU.compName(f.comp))}`,
        score: lv ? [sa, sb] : null,
        when: `${esc(DU.fmtDay(f.date))} · ${DU.x('mc.koS', 'KO')} ${esc(DU.fmtTime(f.time))}${f.venue ? ` · ${esc(f.venue)}` : ''}`,
        below: `${lv ? '' : DU.cdHTML(f)}${btns}` });
      return `${hero}<div data-live-player class="v2-wrap"></div>`;
    }
    return `<section class="mr-hero"><div class="mr-bg">${DU.media(DU.pic('matches.heroImg', 'assets/img/matchday-stadium.jpg'), 'alt=""')}</div><span class="mr-shade" aria-hidden="true"></span>
      <div class="v2-wrap mr-heroin">
        <h1 class="sr-only">${tr('m.title')}</h1>
        <div class="mr-next">
          ${lv ? `<span class="mr-livetag"><span class="mr-dot"></span>${tr('c.live')} · ${esc(lv.label)}</span>` : `<span class="mr-k">${DU.x('matches.nextK', 'Next match')} · ${esc(DU.compName(f.comp))}</span>`}
          <div class="mr-vs">
            <div class="mr-team">${DU.crestFor(a, f, 'mr-crest')}<span>${esc(a)}</span></div>
            <span class="mr-mid${lv ? ' is-live' : ''}">${lv ? `${esc(sa || 0)} – ${esc(sb || 0)}` : 'VS'}</span>
            <div class="mr-team">${DU.crestFor(b, f, 'mr-crest')}<span>${esc(b)}</span></div>
          </div>
          <span class="mr-when">${esc(DU.fmtDay(f.date))} · ${esc(DU.fmtTime(f.time))}${f.venue ? ` · ${esc(f.venue)}` : ''}</span>
          ${lv ? '' : `<div class="mr-cd" data-cd="${esc(f.date)}T${esc(f.time || '00:00')}">${[['d', DU.x('cd.days', 'Days')], ['h', DU.x('cd.hrs', 'Hrs')], ['m', DU.x('cd.min', 'Min')], ['s', DU.x('cd.sec', 'Sec')]].map(([k, l]) => `<div><b data-c="${k}">00</b><span>${l}</span></div>`).join('')}</div>`}
          <div class="mr-btns">
            ${lv && f.stream ? `<button type="button" class="v2-btn mr-red" data-watch-live>${ic.play}${DU.x('matches.watchLive', 'Watch live')}</button>` : ''}
            ${mcOn() ? `<a class="v2-btn mr-red" href="${mcHref(f)}">${tr('c.matchCentre')}</a>` : ''}
            ${lv ? '' : `<a class="v2-btn mr-ghost" href="${calHref([f])}" download="dallas-united-match.ics">${DU.x('mh.cal', 'Add to calendar')}</a>`}
          </div>
        </div>
        ${latest.length ? `<div class="mr-latest"><span class="mr-k2">${DU.x('matches.latest', 'Latest results')}</span><div class="mr-lgrid">${latest.map((g) => { const [ha, hb] = DU.teams(g), [x1, x2] = DU.score(g); const inner = `<span class="mr-lk"><span>${esc(DU.fmtDay(g.date, true))} · ${esc(DU.compName(g.comp))}</span>${mcOn() ? `<span>${tr('c.matchCentre')} →</span>` : ''}</span><span class="mr-lr"><span>${esc(ha)}</span><b>${esc(x1 || 0)} – ${esc(x2 || 0)}</b><span>${esc(hb)}</span>${badge(wdl(g))}</span>`; return mcOn() ? `<a class="mr-lc" href="${mcHref(g)}">${inner}</a>` : `<div class="mr-lc">${inner}</div>`; }).join('')}</div></div>` : ''}
      </div></section>
      <div data-live-player class="v2-wrap"></div>`;
  };

  const navHTML = () => {
    const tabs = [['fixtures', DU.x('matches.t2', 'Fixtures')], ['results', DU.x('matches.t3', 'Results')], ...(DU.on('standings', d) ? [['table', DU.x('matches.t4b', 'Table')]] : [])];
    return `<nav class="mr-nav" aria-label="${tr('m.title')}"><div class="v2-wrap mr-navin">
      <div class="mr-tabs" role="tablist">${tabs.map(([k, l]) => `<button type="button" role="tab" class="mr-tab" data-tab="${k}" aria-selected="${state.tab === k}">${l}</button>`).join('')}</div>
      ${upcoming().length ? `<a class="mr-sync" href="${calHref(upcoming())}" download="dallas-united-fixtures.ics">${ic.cal}<span>${DU.x('matches.sync', 'Sync to calendar')}</span></a>` : ''}
    </div></nav>`;
  };

  const pool = () => (state.tab === 'results' ? results().slice().reverse() : upcoming()).filter((g) => state.comp === 'All' || g.comp === state.comp);
  const COMP_ORDER = ['League', 'US Open Cup', 'Texas Cup', 'Friendly'];
  const compLabel = (c) => (c === 'All' ? DU.x('matches.allComp', 'All') : c === 'League' ? (d.settings.leagueShort || d.settings.league || DU.compName(c)) : c === 'Friendly' ? DU.x('matches.friendlies', 'Friendlies') : DU.compName(c));
  const filtersHTML = () => {
    const comps = [...Array.from(new Set(all().map((g) => g.comp))).sort((x, y) => (COMP_ORDER.indexOf(x) < 0 ? 9 : COMP_ORDER.indexOf(x)) - (COMP_ORDER.indexOf(y) < 0 ? 9 : COMP_ORDER.indexOf(y)))];
    return `<div class="v2-wrap mr-sel">${comps.length > 1 ? `<div class="mr-chips" role="group" aria-label="${DU.x('matches.comp', 'Competition')}">${comps.map((c) => `<button type="button" class="mr-chip" data-comp="${esc(c)}" aria-pressed="${state.comp === c}">${esc(compLabel(c))}</button>`).join('')}</div>` : ''}</div>`;
  };

  // season numbers (from full-time results; follows the competition filter)
  const done = () => results().filter((g) => state.comp === 'All' || g.comp === state.comp);
  const rec = (list) => { const w = list.filter((g) => wdl(g) === 'W').length, l = list.filter((g) => wdl(g) === 'L').length; return { w, d: list.length - w - l, l, n: list.length }; };
  const recStr = (r) => `${r.w}${DU.x('rec.w', 'W')} ${r.d}${DU.x('rec.d', 'D')} ${r.l}${DU.x('rec.l', 'L')}`;
  const seasonStats = () => {
    const L = done(); const home = rec(L.filter((g) => g.ha === 'Home')), away = rec(L.filter((g) => g.ha === 'Away'));
    let big = null; L.forEach((g) => { const m = Number(g.du || 0) - Number(g.op || 0); if (m > 0 && (!big || m > big.m || (m === big.m && Number(g.du) > Number(big.g.du)))) big = { m, g }; });
    let run = 0, best = 0, bestEnd = null; L.forEach((g) => { if (wdl(g) !== 'L') { run += 1; if (run > best) { best = run; bestEnd = g; } } else run = 0; });
    const cs = L.filter((g) => Number(g.op || 0) === 0).length;
    return { L, home, away, big, best, bestEnd, cur: run, cs };
  };
  const recordsHTML = (side) => {
    const S = seasonStats(); if (!S.L.length) return '';
    const bg = S.big ? `<b class="rc-v">${esc(S.big.g.du)}–${esc(S.big.g.op)}</b><span class="rc-s">${S.big.g.ha === 'Home' ? DU.x('rec.vs', 'vs') : DU.x('rec.at', 'at')} ${esc(S.big.g.opp)}</span>` : `<b class="rc-v">–</b><span class="rc-s">${DU.x('rec.noWin', 'No wins yet')}</span>`;
    const cards = [
      [DU.x('rec.home', 'Home'), `<b class="rc-v">${recStr(S.home)}</b><span class="rc-s">${S.home.n} ${S.home.n === 1 ? DU.x('rec.game', 'game') : DU.x('rec.games', 'games')}</span>`, 'home'],
      [DU.x('rec.away', 'Away'), `<b class="rc-v">${recStr(S.away)}</b><span class="rc-s">${S.away.n} ${S.away.n === 1 ? DU.x('rec.game', 'game') : DU.x('rec.games', 'games')}</span>`, 'away'],
    ];
    return `<div class="${side ? 'rc-side' : 'v2-wrap rc-wrap'}"><h2 class="rc-h">${DU.x('rec.title', 'Season so far')}</h2><div class="rc-g">${cards.map(([k, v, c]) => `<div class="rc rc-${c}"><span class="rc-k">${k}</span>${v}</div>`).join('')}</div></div>`;
  };
  // top scorers from the scorers typed for each finished game (falls back to the goals on each player)
  const topScorers = () => {
    const by = {}; const clean = (x) => x.replace(/\(.*?\)/g, '').replace(/[0-9’'+]+/g, '').replace(/\b(pen|p|og)\b\.?/gi, '').trim();
    results().forEach((g) => DU.scorerList(g.scorers).forEach((x) => { const n = clean(x); if (n) by[n] = (by[n] || 0) + 1; }));
    const people = (d.people || []).filter((p) => p.group === 'Player');
    const find = (n) => { const l = n.toLowerCase(); return people.find((p) => `${p.first} ${p.last}`.toLowerCase() === l) || people.find((p) => String(p.last).toLowerCase() === l || l.endsWith(` ${String(p.last).toLowerCase()}`)); };
    let list = Object.entries(by).map(([n, g]) => ({ n, g, p: find(n) }));
    if (!list.length) list = people.filter((p) => Number(p.goals) > 0).map((p) => ({ n: `${p.first} ${p.last}`, g: Number(p.goals), p }));
    return list.sort((a, b) => b.g - a.g || a.n.localeCompare(b.n)).slice(0, 5);
  };
  const scorersHTML = () => {
    const L = topScorers();
    const row = (x, i) => `<li><span class="ts-r">${i + 1}</span><span class="ts-p">${x.p && x.p.img ? `<img src="${esc(x.p.img)}" alt="" loading="lazy">` : `<i>${esc(x.n.split(/\s+/).map((w) => w[0]).join('').slice(0, 2).toUpperCase())}</i>`}</span>${x.p ? `<a class="ts-n" href="team.html?p=${encodeURIComponent(x.p.id)}">${esc(`${x.p.first} ${x.p.last}`)}</a>` : `<span class="ts-n">${esc(x.n)}</span>`}<b class="ts-g">${x.g}</b></li>`;
    return `<div class="ts"><div class="ts-top"><h3 class="ts-h">${DU.x('ts.title', 'Top scorers')}</h3><span class="ts-k">${DU.x('ts.goals', 'Goals')}</span></div>${L.length ? `<ol class="ts-l">${L.map(row).join('')}</ol>` : `<p class="ts-none">${DU.x('ts.none', 'No goals yet. The first one is coming.')}</p>`}</div>`;
  };

  const rowHTML = (f) => {
    const [a, b] = DU.teams(f), [sa, sb] = DU.score(f), done = isDone(f), lv = DU.liveFor(d, f), pending = !done && !lv && past(f);
    const hl = done ? hlFor(f) : null;
    const showSc = done || lv;
    const opp = f.ha === 'Home' ? b : a;
    const line = (nm, sc) => `<span class="lr-t${nm === 'Dallas United' ? ' us' : ''}"><b class="lr-n">${showSc ? esc(sc || 0) : ''}</b><span class="lr-nm">${esc(nm)}</span></span>`;
    const upcomingRow = !done && !lv && !pending;
    const teams = upcomingRow ? line(opp, '') : `${line(a, sa)}${line(b, sb)}`;
    const btns = done || lv
      ? `${hl || (lv && f.stream) ? `<button type="button" class="mr-ib" data-play="${hl ? esc(hl.id) : ''}"${lv ? ' data-watch-live' : ''} aria-label="${DU.x('matches.watch', 'Watch the match')}" title="${DU.x('matches.watch', 'Watch the match')}">${ic.play}</button>` : ''}`
      : `${pending ? '' : `<a class="mr-ib" href="${calHref([f])}" download="dallas-united-match.ics" aria-label="${DU.x('mh.cal', 'Add to calendar')}" title="${DU.x('mh.cal', 'Add to calendar')}">${ic.cal}</a>`}`;
    const dt = DU.dt(f.date, f.time);
    const when = `<b>${lv ? `${tr('c.live')} · ${esc(lv.label)}` : esc(DU.fmtTime(f.time))}</b> / ${esc(dt.toLocaleDateString(DU.locale(), { day: 'numeric', month: 'short', year: 'numeric' }))}`;
    const ht = done ? DU.htScore(f) : null, pk = done ? DU.pensLine(f) : '';
    const note = pending ? DU.x('matches.tbc', 'Score to come') : [ht ? `${DU.x('mc.htS', 'HT')} ${ht[0]}–${ht[1]}` : '', pk ? `${DU.pens(f).won ? DU.x('pens.won', 'Won') : DU.x('pens.lost', 'Lost')} ${DU.pens(f).usN}–${DU.pens(f).themN} ${DU.x('pens.on', 'on penalties')}` : ''].filter(Boolean).join(' · ');
    return `<div class="mr-row lr${lv ? ' is-live' : ''}${done ? ' is-done' : ''}${hl ? ' has-hl' : ''}">
      <div class="lr-side">${DU.crestFor(opp, f, 'lr-crest')}<span class="lr-ha">${f.ha === 'Home' ? DU.x('matches.home', 'Home') : DU.x('matches.away', 'Away')}</span></div>
      <div class="lr-main">
        ${mcOn() ? `<a class="lr-teams" href="${mcHref(f)}">${teams}</a>` : `<div class="lr-teams">${teams}</div>`}
        ${note ? `<span class="lr-note${pending ? '' : ' lr-note2'}">${esc(note)}</span>` : ''}
        <div class="lr-meta"><span class="lr-venue">${esc(f.venue || '')}</span><span class="lr-comp">${esc(DU.compName(f.comp))}</span><span class="lr-when">${when}</span></div>
        <div class="lr-foot">${mcOn() ? `<a class="lr-mc" href="${mcHref(f)}">${tr('c.matchCentre')} <span aria-hidden="true">→</span></a>` : '<span></span>'}<span class="mr-acts">${btns}</span></div>
      </div>
    </div>`;
  };

  const listHTML = () => {
    const list = pool().filter((g) => state.month === 'all' || DU.monthKey(g.date) === state.month);
    if (!list.length) return `<p class="mr-empty">${state.tab === 'results' ? DU.x('matches.noRes', 'No results yet.') : DU.x('matches.none', 'No matches here yet.')}</p>`;
    const keys = []; list.forEach((g) => { const k = DU.monthKey(g.date); if (!keys.includes(k)) keys.push(k); });
    return keys.map((k) => `<h2 class="mr-mh">${esc(DU.monthName(k))} ${k.slice(0, 4)}</h2>${list.filter((g) => DU.monthKey(g.date) === k).map(rowHTML).join('')}`).join('');
  };

  const tableHTML = () => {
    const keys = ['league', 'cup'].filter((t) => d.table && d.table[t]); if (!keys.length) return '';
    if (!keys.includes(state.table)) state.table = keys[0];
    const T = d.table[state.table];
    const sorted = [...T.rows].sort((x, y) => (y.pts - x.pts) || ((y.gf - y.ga) - (x.gf - x.ga)) || (y.gf - x.gf));
    const formOf = (r) => String(r.form || '').toUpperCase().replace(/[^WDL]/g, '').slice(-5).split('');
    const move = (r) => { const m = String(r.move || '').toLowerCase(); return m === 'up' ? '<span class="mt2-up" aria-label="Up">▲</span>' : m === 'down' ? '<span class="mt2-dn" aria-label="Down">▼</span>' : '<span class="mt2-eq" aria-hidden="true">•</span>'; };
    const crest = (r) => (r.us ? DU.ourCrest('mt2-crest') : r.logo ? `<img class="mt2-crest" src="${esc(r.logo)}" alt="">` : `<span class="mt2-crest mt2-ini">${esc(String(r.name).split(/\s+/).map((w) => w[0]).join('').slice(0, 3).toUpperCase())}</span>`);
    const line = Number(T.line || 0);
    return `<div class="mt2-top"><div class="mt2-id">${DU.leagueBadge(state.table === 'league' ? 'League' : 'Texas Cup', 'mt2-logo')}<div><h2 class="mt2-h">${esc(T.title)}</h2><p>${DU.x('matches.tz', 'All times are Dallas time (Central) and may change.')}</p></div></div>
      ${keys.length > 1 ? `<label class="mr-dd">${ic.sort}<select data-table aria-label="${DU.x('matches.comp', 'Competition')}">${keys.map((t) => `<option value="${t}"${t === state.table ? ' selected' : ''}>${esc(d.table[t].title)}</option>`).join('')}</select></label>` : ''}</div>
      <div class="mt2-wrap"><table class="mt2"><thead><tr><th class="l">${DU.x('mt.pos', 'Pos')}</th><th></th><th></th><th class="l">${DU.x('mt.team', 'Team')}</th><th>P</th><th>W</th><th>D</th><th>L</th><th class="sep">${DU.x('mt.for', 'For')}</th><th>GA</th><th>GD</th><th class="sep">Pts</th><th>${DU.x('matches.form2', 'Form')}</th></tr></thead><tbody>
      ${sorted.map((r, i) => { const gd = r.gf - r.ga; return `<tr class="${r.us ? 'is-us' : ''}${line && i + 1 === line ? ' is-line' : ''}"><td class="pos">${i + 1}</td><td>${crest(r)}</td><td class="mv">${move(r)}</td><td class="nm">${esc(String(r.name).toUpperCase())}</td><td>${r.p}</td><td>${r.w}</td><td>${r.d}</td><td>${r.l}</td><td class="sep">${r.gf}</td><td>${r.ga}</td><td>${gd > 0 ? '+' : ''}${gd}</td><td class="sep pts">${r.pts}</td><td><span class="mt2-form">${formOf(r).map((x) => `<span class="mt2-f mt2-${x}">${x}</span>`).join('')}</span></td></tr>`; }).join('')}
      </tbody></table></div><p class="mt2-key">${DU.x('matches.1', 'W = win · D = draw · L = loss · GF/GA = goals for/against · GD = goal difference')}</p>`;
  };
  const tableTab = () => {
    const tb = tableHTML(); const k = tb.indexOf('<div class="mt2-wrap">');
    const head = k > 0 ? tb.slice(0, k) : '', body = k > 0 ? tb.slice(k) : tb;
    return `<div class="mt-tab">${head ? `<div class="mt-head">${head}</div>` : ''}<div class="mt-lay"><div class="mt-main">${body || `<p class="mr-empty">${DU.x('matches.noTable', 'The table appears once the season starts.')}</p>`}</div><aside class="mt-aside">${scorersHTML()}${recordsHTML(true)}</aside></div></div>`;
  };

  function render() {
    clearInterval(tick);
    const listTab = state.tab !== 'table';
    main.innerHTML = `${heroHTML()}${navHTML()}${listTab ? filtersHTML() : ''}<section class="v2-wrap mr-body" aria-live="polite">${listTab ? listHTML() : tableTab()}</section>`;
    bind();
  }
  function bind() {
    DU.$$('[data-tab]').forEach((b) => b.addEventListener('click', () => { state.tab = b.dataset.tab; state.month = 'all'; const y = DU.$('.mr-nav').offsetTop; render(); scrollTo(0, Math.min(scrollY, y)); history.replaceState(null, '', `matches.html?tab=${state.tab}`); }));
    DU.$$('[data-month]').forEach((b) => b.addEventListener('click', () => { state.month = b.dataset.month; const y = scrollY; render(); scrollTo(0, y); }));
    DU.$$('[data-comp]').forEach((c) => c.addEventListener('click', () => { state.comp = state.comp === c.dataset.comp ? 'All' : c.dataset.comp; /* tap again to see every game */ state.month = 'all'; const y = scrollY; render(); scrollTo(0, y); }));
    const tb = DU.$('[data-table]'); if (tb) tb.addEventListener('change', () => { state.table = tb.value; const y = scrollY; render(); scrollTo(0, y); });
    DU.$$('[data-play]').forEach((b) => { if (b.dataset.play) b.addEventListener('click', () => DU.playVideo(d, b.dataset.play)); });
    DU.$$('[data-watch-live]').forEach((b) => b.addEventListener('click', () => { const f = focusFx(); if (!f || !f.stream) return; const box = DU.$('[data-live-player]'); box.innerHTML = DU.ytPlayer(f.stream); box.scrollIntoView({ behavior: 'smooth', block: 'center' }); }));
    tick = DU.runCountdowns(DU.$('.mch') || DU.$('.mr-hero'));
  }

  render();
  DU.layout({ active: 'matches', v2: true });
  const keyOf = (v) => JSON.stringify([v.live, v.fixtures.map((g) => [g.id, g.status, g.du, g.op, g.pensUs, g.pensThem, g.htDu, g.htOp])]);
  let lastKey = keyOf(d);
  const poll = () => { const v = DU.fresh(); const k = keyOf(v); const running = DU.LIVE_PERIODS.includes(v.live.period); if (k !== lastKey || running) { lastKey = k; d = v; const y = scrollY; render(); scrollTo(0, y); } };
  setInterval(poll, 5000);
  window.addEventListener('storage', poll);
})();
