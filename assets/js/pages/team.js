(function () {
  const d = DU.store.get(), tr = DU.tr, t = DU.t, esc = DU.esc, sv = DU.sv;
  const main = DU.$('#main');
  const people = d.people.filter((p) => p.visible !== false);
  const POS = ['Goalkeeper', 'Defender', 'Midfielder', 'Forward'];
  const FILTERS = [['all', DU.x('team.all', 'All')], ...POS.map((p) => [p, tr(`t.${p}`)]), ['staff', tr('t.staff')]];
  let view = DU.param('view') === 'staff' ? 'staff' : 'all';
  const age = (dob) => { if (!dob) return ''; const b = new Date(dob); const n = new Date(); let a = n.getFullYear() - b.getFullYear(); if (n < new Date(n.getFullYear(), b.getMonth(), b.getDate())) a -= 1; return a > 0 && a < 90 ? String(a) : ''; };
  const fmtD = (iso) => { if (!iso) return ''; const x = new Date(`${iso}T12:00:00`); return isNaN(x) ? '' : x.toLocaleDateString(DU.locale(), { day: 'numeric', month: 'long', year: 'numeric' }); };
  const flagOf = (p, cls) => (p.flag ? `<img class="${cls}" src="${esc(p.flag)}" alt="">` : p.nat ? DU.natFlag(p.nat, cls) : '');
  const byNo = (a, b) => Number(a.no || 99) - Number(b.no || 99);
  const isCoach = (p) => p.group === 'Staff' && /head coach/i.test(p.pos || '');

  const POS_S = { Goalkeeper: 'GK', Defender: 'DEF', Midfielder: 'MID', Forward: 'FWD' };
  const NAT_S = { USA: 'US', Mexico: 'MX', Colombia: 'CO', Nigeria: 'NG', Ghana: 'GH', Brazil: 'BR', Canada: 'CA', England: 'EN', Germany: 'DE', France: 'FR', Spain: 'ES', Argentina: 'AR' };
  const hov = (p) => {
    const st = [[age(p.dob), DU.x('tq.age', 'Years')], [p.nat ? `${esc(NAT_S[p.nat] || String(p.nat).slice(0, 2).toUpperCase())}` : '', DU.x('pp.nat', 'Nationality'), p.nat ? flagOf(p, 'tq-hflag') : ''], [p.group === 'Player' ? (POS_S[p.pos] || esc(p.pos)) : '', DU.x('pp.pos', 'Position')], [p.joined ? String(p.joined).slice(0, 4) : '', DU.x('tq.start', 'Start')]].filter((x) => x[0]);
    return `<span class="tq-hov" aria-hidden="true"><span class="tq-hst">${st.map(([v, k, fl]) => `<span class="tq-hs"><b>${v}${fl ? ` ${fl}` : ''}</b><small>${k}</small></span>`).join('')}</span><span class="v2-btn v2-btn-o tq-hbtn">${p.group === 'Player' ? DU.x('tq.profile', 'Player profile') : DU.x('tq.profileS', 'Profile')} ›</span></span>`;
  };
  const card = (p) => `<a class="tq-card" href="team.html?p=${encodeURIComponent(p.id)}" data-open="${esc(p.id)}" aria-label="${esc(p.first)} ${esc(p.last)}, ${esc(p.pos)}${p.nat ? `, ${esc(p.nat)}` : ''}${p.captain ? ', captain' : ''}">
    <span class="tq-pic">${p.img ? `<img src="${esc(p.img)}" alt="" loading="lazy">` : ''}</span><span class="tq-shade"></span>
    <span class="tq-top">${p.no ? `<span class="tq-no">${esc(p.no)}</span>` : ''}${p.nat ? `<span class="tq-flag" title="${esc(p.nat)}">${flagOf(p, 'tq-flag-i')}</span>` : ''}</span>
    <span class="tq-name"><span class="tq-first">${esc(p.first)}</span><span class="tq-last">${esc(p.last)}</span>${p.group !== 'Player' ? `<span class="tq-role">${esc(p.pos)}</span>` : ''}<span class="tq-line" aria-hidden="true"></span></span>${hov(p)}</a>`;

  const coachBand = (c) => (c ? `<section class="tq-coach"><div class="v2-wrap tq-coach-in">
      <div class="tq-coach-tx"><span class="tq-ghost" aria-hidden="true">${DU.x('team.coachW', 'Coach')}</span>
        <h2 class="tq-coach-n"><a href="team.html?p=${encodeURIComponent(c.id)}" data-open="${esc(c.id)}">${esc(c.first)} ${esc(c.last)}</a></h2>
        <dl class="tq-coach-f">${[[DU.x('pp.dob', 'Date of birth'), fmtD(c.dob)], [DU.x('pp.nat', 'Nationality'), c.nat]].filter((x) => x[1]).map(([k, v]) => `<div><dt>${k}:</dt><dd>${esc(v)}</dd></div>`).join('')}</dl></div>
      <span class="tq-coach-pic">${c.img ? `<img src="${esc(c.img)}" alt="${esc(c.first)} ${esc(c.last)}" loading="lazy">` : ''}</span></div></section>` : '');

  const group = (name, list) => (list.length ? `<section class="tq-group"><h2 class="tq-gh">${esc(name)}</h2><div class="tq-grid">${list.map(card).join('')}</div></section>` : '');

  function list() {
    document.documentElement.classList.remove('pp3-open'); DU.$$('body > .pp3-drawer, body > .pp3-tab').forEach((x) => x.remove());
    document.title = 'Team · Dallas United FC';
    main.innerHTML = `
    ${DU.oldHeaders(d) ? `    <section class="tq-top-sec">
      <span class="nx-bg">${DU.media(DU.pic('team.headImg', 'assets/img/celebrate.jpg'), 'alt=""')}</span><span class="tq-shade2" aria-hidden="true"></span>
      <div class="v2-wrap tq-head">
        <span class="nh-k">${DU.x('team.1', 'Season 2026/27')}</span>
        <h1 class="nh-h">${DU.x('team.list', 'Squad list')}</h1>
        <p class="nh-p">${DU.x('team.sub', 'The players and staff of Dallas United FC.')}</p>

      </div>
    </section>` : DU.titleHero(d, 'team.thT', 'DU 2026/27 squad', '', false, 'team')}
    <section class="nl-top nl-top2 nl-stick"><div class="v2-wrap"><div class="nl-bar"><div class="nl-tabs" role="tablist" aria-label="${DU.x('team.filter', 'Show')}">${FILTERS.map(([k, l]) => `<button type="button" role="tab" class="nl-tab" data-view="${k}" aria-selected="${view === k}">${esc(l)}</button>`).join('')}</div></div></div></section>
    <div class="tq-body" data-body></div>${(() => {
      const nowT = Date.now();
      const up = DU.sortFx(d.fixtures).filter((f) => ['Upcoming', 'Live', 'Half-time'].includes(f.status) && DU.dt(f.date, f.time).getTime() > nowT - 2.5 * 36e5).slice(0, 10);
      if (!up.length || !DU.on('matches', d)) return '';
      const lg = (f) => (f.comp === 'League' ? [d.settings.leagueShort || d.settings.league, d.settings.leagueDivision].filter(Boolean).join(' ') : DU.compName(f.comp));
      const card = (f) => { const [a, b] = DU.teams(f); const live = DU.liveFor(d, f) || f.status === 'Live' || f.status === 'Half-time';
        return `<div class="hx-gc">${DU.media(f.img || DU.pic('matches.heroImg', 'assets/img/matchday-stadium.jpg'), 'alt="" loading="lazy"')}<div class="hx-gcx"><span class="v2-kick gold">${esc(lg(f))}</span><span class="hx-gcd">${esc(DU.fmtDay(f.date))} · ${esc(DU.fmtTime(f.time))}</span><span class="hx-gcr">${DU.crestFor(a, f, 'hx-crest')}${DU.crestFor(b, f, 'hx-crest')}</span><span class="hx-gn">${esc(a)}<span>${esc(b)}</span></span><span class="hx-gcv">${esc(f.venue || '')}</span>${live ? `<a class="v2-btn v2-btn-live" href="match-centre.html?id=${esc(f.id)}"><span class="live-dot"></span>${tr('c.live')} · ${tr('c.matchCentre')}</a>` : `<a class="v2-btn v2-btn-o" href="match-centre.html?id=${esc(f.id)}">${tr('c.matchCentre')}</a>`}</div></div>`; };
      const ar = `<div class="v2-arr"><button type="button" class="v2-ic" data-move="-1" aria-label="${DU.x('hx.prevG', 'Earlier games')}">${sv('left')}</button><button type="button" class="v2-ic" data-move="1" aria-label="${DU.x('hx.nextG', 'Later games')}">${sv('right')}</button></div>`;
      return `<section class="v2-sec hx-dark hx-games tq-games" data-slider><div class="v2-wrap hx-sh"><div class="hx-sl"><h2 class="v2-big">${DU.x('team.gamesT', 'Games')}</h2></div>${ar}</div><div class="hx-side hx-side2"><div class="v2-trk hx-ttr" data-trk>${up.map(card).join('')}</div></div><div class="v2-wrap"><div class="hx-foot hx-foot2"><a class="v2-more" href="matches.html">${sv('right')}${DU.x('h.allMatches', 'All matches')}</a></div></div></section>`;
    })()}`;
    draw();
    DU.$$('[data-slider]').forEach((root) => { const trk = DU.$('[data-trk]', root); if (trk) DU.$$('[data-move]', root).forEach((bt) => bt.addEventListener('click', () => trk.scrollBy({ left: Number(bt.dataset.move) * Math.max(280, trk.clientWidth * 0.7), behavior: 'smooth' }))); });
    DU.$$('[data-view]').forEach((b) => b.addEventListener('click', () => { view = b.dataset.view; history.replaceState(null, '', view === 'staff' ? 'team.html?view=staff' : 'team.html'); draw(); }));
  }
  function draw() {
    DU.$$('[data-view]').forEach((b) => b.setAttribute('aria-selected', String(b.dataset.view === view)));
    const players = people.filter((p) => p.group === 'Player');
    const staff = people.filter((p) => p.group === 'Staff');
    const coach = staff.find(isCoach);
    const coaching = staff.filter((p) => p !== coach && /coach/i.test(p.pos || ''));
    const club = staff.filter((p) => p !== coach && !/coach/i.test(p.pos || ''));
    const showPos = view === 'all' ? POS : POS.includes(view) ? [view] : [];
    const showStaff = view === 'all' || view === 'staff';
    DU.$('[data-body]').innerHTML = `
      ${showPos.length ? `<div class="v2-wrap tq-wrap">${showPos.map((pos) => group(tr(`t.${pos}`), players.filter((p) => p.pos === pos).sort(byNo))).join('')}</div>` : ''}
      ${showStaff ? `${coachBand(coach)}<div class="v2-wrap tq-wrap">${group(tr('t.coaching'), coaching)}${group(tr('t.club'), club)}</div>` : ''}`;
    bindOpen();
  }

  function open(id) {
    document.documentElement.classList.remove('pp3-open');
    const p = people.find((x) => x.id === id); if (!p) { list(); return; }
    const isP = p.group === 'Player';
    const cardOn = ((d.cardP || {})[p.id] || {}).on !== false && DU.on('walletCards', d);
    const a = age(p.dob);
    const facts = [
      [isP ? DU.x('pp.pos', 'Position') : DU.x('pp.role', 'Role'), esc(isP ? tr(`t.${p.pos}`).replace(/s$/, '') : p.pos)],
      [DU.x('pp.dob', 'Date of birth'), p.dob ? `${esc(fmtD(p.dob))}${a ? ` (${a})` : ''}` : ''],
      [DU.x('pp.nat', 'Nationality'), p.nat ? `${esc(p.nat)} <span class="pp3-flag">${flagOf(p, 'pp3-flag-i')}</span>` : ''],
      [DU.x('pp.social', 'Social media'), p.instagram ? `<a class="pp3-ig" href="${esc(p.instagram)}" target="_blank" rel="noopener" aria-label="Instagram">${sv('instagram')}</a>` : '']
    ].filter((f) => f[1]);
    const squad = people.filter((x) => x.group === p.group).sort(byNo);
    // season stats: from the line-ups saved in Admin and the scorers typed for each match
    const statsHTML = (() => {
      if (!isP) return '';
      const gk = p.pos === 'Goalkeeper';
      const last = String(p.last || '').toLowerCase();
      const rows = DU.sortFx(d.fixtures.filter((f) => f.status === 'Full time')).map((f) => {
        const lu = (d.lineups || {})[f.id] || {};
        const evs = Array.isArray(f.events) ? f.events : [];
        const len = Number(f.mins) || 90, mn = (e) => Math.min(len, parseInt(String(e.min || '0'), 10) || 0);
        const started = Array.isArray(lu.xi) && lu.xi.includes(p.id);
        const offE = evs.find((e) => e.kind === 'sub' && e.pid === p.id), onE = evs.find((e) => e.kind === 'sub' && e.pin === p.id);
        const redE = evs.find((e) => e.kind === 'card' && e.color === 'r' && e.pid === p.id);
        const came = started ? 0 : onE ? mn(onE) : null;
        const left = Math.min(offE ? mn(offE) : len, redE ? mn(redE) : len);
        const played = came !== null;
        // goals: from the live events when the game was run in Live match mode, otherwise from the scorers line
        const goals = evs.length ? evs.filter((e) => e.kind === 'goal' && e.dd && !e.og && e.pid === p.id).length : (last ? String(f.scorers || '').split(',').map((x) => x.trim()).filter((x) => x.toLowerCase().startsWith(last)).length : 0);
        if (!played && !goals) return null;
        const us = +f.du || 0, them = +f.op || 0;
        // clean sheet for a goalkeeper: on the pitch for the whole game (or until the end) and we let in nothing while he was on
        const conc = evs.length ? evs.filter((e) => e.kind === 'goal' && e.od && mn(e) >= (came || 0) && mn(e) <= left).length : them;
        return { f, started, goals, mins: played ? Math.max(1, left - (came || 0)) : null, cs: played && conc === 0 && (left - (came || 0)) >= 60, res: us > them ? 'W' : us < them ? 'L' : 'D', sc: `${us}–${them}` };
      }).filter(Boolean);
      const sum = (k) => rows.reduce((a, r) => a + (+r[k] || 0), 0);
      const k4 = gk ? [rows.filter((r) => r.cs).length, DU.x('ps.cs', 'Clean sheets')] : [rows.filter((r) => r.started).length, DU.x('ps.starts', 'Starts')];
      const kpis = [[rows.length, DU.x('ps.apps', 'Appearances')], [rows.some((r) => r.mins) ? sum('mins') : '–', DU.x('ps.mins', 'Minutes')], [sum('goals'), DU.x('ps.goals', 'Goals')], k4];
      return `<section class="ps"><div class="ps-k">${kpis.map(([v, l]) => `<div><b>${esc(v)}</b><small>${l}</small></div>`).join('')}</div>
        <div class="v2-wrap ps-in"><h2 class="ps-h">${esc(d.settings && d.settings.season ? d.settings.season : '2026/27')} ${DU.x('ps.mbm', 'match by match')}</h2>
        ${rows.length ? `<div class="ps-scroll"><table class="ps-t"><thead><tr><th>${DU.x('ps.date', 'Date')}</th><th>${DU.x('ps.opp', 'Opponent')}</th><th>${DU.x('ps.res', 'Result')}</th><th class="n">${DU.x('ps.min', 'Min')}</th><th class="n">${DU.x('ps.goals', 'Goals')}</th>${gk ? `<th class="n">${DU.x('ps.cs1', 'Clean sheet')}</th>` : ''}</tr></thead>
          <tbody>${rows.map((r) => `<tr><td>${esc(DU.dt(r.f.date).toLocaleDateString(DU.locale(), { month: 'short', day: 'numeric' }))}</td><td>${esc(r.f.opp)}</td><td><span class="ps-r ${r.res.toLowerCase()}">${r.res}</span> ${esc(r.sc)}</td><td class="n">${r.mins == null ? '–' : r.mins}</td><td class="n">${r.goals || '–'}</td>${gk ? `<td class="n">${r.cs ? DU.x('ps.yes', 'Yes') : '–'}</td>` : ''}</tr>`).join('')}</tbody></table></div>`
          : `<p class="ps-empty">${DU.x('ps.none', 'Stats show here after his first match. They come from the line-ups and scorers saved for each game.')}</p>`}</div></section>`;
    })();
    const bg = (d.pageHeroes && d.pageHeroes.team) || p.img;
    document.title = `${p.first} ${p.last} · Dallas United FC`;
    main.innerHTML = `
    <section class="pp3">
      <span class="pp3-bg" aria-hidden="true">${bg ? DU.media(bg, 'alt=""') : ''}</span><span class="pp3-shade" aria-hidden="true"></span>
      <div class="v2-wrap pp3-in">
        <div class="pp3-copy">
          <a class="v2-btn v2-btn-o pp3-all" href="team.html${isP ? '' : '?view=staff'}">‹ ${isP ? DU.x('pp.allP', 'All players') : DU.x('pp.allS', 'All staff')}</a>
          <h1 class="pp3-name"><span>${esc(p.first)}</span><span>${esc(p.last)}</span></h1>
          <dl class="pp3-facts">${facts.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>
          ${cardOn ? `<button type="button" class="v2-btn v2-btn-p pp3-card" data-pcard>${DU.x('pp.card', 'Get player card')}</button>` : ''}
        </div>
        <div class="pp3-pic">${p.img ? DU.media(p.img, `alt="${esc(p.first)} ${esc(p.last)}"`) : ''}${p.no ? `<span class="pp3-no">${esc(p.no)}</span>` : ''}${cardOn ? `<button type="button" class="v2-btn v2-btn-p pp3-card2" data-pcard>${DU.x('pp.card', 'Get player card')}</button>` : ''}</div>
      </div>
      <button type="button" class="pp3-tab" data-pick aria-expanded="false" aria-controls="pp3-drawer">${isP ? DU.x('pp.pick', 'Pick player') : DU.x('pp.pickS', 'Pick staff')} <span aria-hidden="true">‹</span></button>
      <aside class="pp3-drawer" id="pp3-drawer" aria-label="${isP ? DU.x('pp.pick', 'Pick player') : DU.x('pp.pickS', 'Pick staff')}"><ul>${squad.map((x) => `<li><a href="team.html?p=${encodeURIComponent(x.id)}" data-open="${esc(x.id)}" class="${x.id === p.id ? 'on' : ''}"><span class="pp3-dp">${x.img ? `<img src="${esc(x.img)}" alt="" loading="lazy">` : ''}</span><span class="pp3-dn">${esc(x.first)}<br>${esc(x.last)}</span></a></li>`).join('')}</ul></aside>
    </section>${statsHTML}
    <button type="button" class="pp3-pickb" data-pick aria-controls="pp3-drawer">${isP ? DU.x('pp.pick', 'Pick player') : DU.x('pp.pickS', 'Pick staff')}<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 15 6-6 6 6"/></svg></button>`;
    bindOpen();
    const tabs = DU.$$('[data-pick]'), sec = DU.$('.pp3');
    tabs.forEach((tab) => tab.addEventListener('click', () => { const on = !sec.classList.contains('pick'); sec.classList.toggle('pick', on); document.documentElement.classList.toggle('pp3-open', on); tabs.forEach((x) => x.setAttribute('aria-expanded', String(on))); }));
    // the player list sits on top of everything (phone: a sheet from the bottom; computer: a panel on the right), so it works wherever you have scrolled to
    { const t0 = DU.$('.pp3 .pp3-tab'); if (t0) { DU.$$('body > .pp3-tab').forEach((x) => x.remove()); document.body.appendChild(t0); } }
    const dr = DU.$('#pp3-drawer'); if (dr) { DU.$$('body > .pp3-drawer').forEach((x) => { if (x !== dr) x.remove(); }); document.body.appendChild(dr); dr.addEventListener('click', (e) => { if (e.target.closest('a')) { document.documentElement.classList.remove('pp3-open'); } }); }
    // phones: the name stays on one line, as big as it fits
    const nm = DU.$('.pp3-name'); const fit = () => { if (!nm || innerWidth > 760) { if (nm) nm.style.fontSize = ''; return; } let fs = Math.min(72, innerWidth * 0.17); nm.style.fontSize = `${fs}px`; while (nm.scrollWidth > nm.clientWidth + 1 && fs > 22) { fs -= 1; nm.style.fontSize = `${fs}px`; } };
    fit(); addEventListener('resize', fit); if (document.fonts && document.fonts.ready) document.fonts.ready.then(fit);
    // phones: the "Pick player" button sticks to the bottom of the screen until the footer comes into view
    const pb = DU.$('.pp3-pickb'), nl = DU.$('.v2-ft') || DU.$('.ft3-nl');
    const tb2 = DU.$('.pp3-tab'); if (nl && 'IntersectionObserver' in window) new IntersectionObserver((en) => [pb, tb2].forEach((x) => x && x.classList.toggle('gone', en[0].isIntersecting))).observe(nl);
    DU.$$('[data-pcard]').forEach((pc) => pc.addEventListener('click', () => {
      const m = DU.modal(`<div class="stack" style="--gap:18px;padding:clamp(22px,4vw,36px);align-items:center;text-align:center"><h2 class="display" style="font-size:34px">${isP ? tr('t.card') : 'Get the staff card'}</h2><p class="muted" style="margin:0">${isP ? tr('t.cardText') : 'Free. Save it to your phone wallet.'}</p>${walletCard(p)}
        <div class="row" style="--gap:10px;justify-content:center"><button type="button" class="wallet-btn" style="background:#000;color:#fff;border:none" data-wallet="Apple Wallet">${tr('t.apple')}</button><button type="button" class="wallet-btn" style="background:#fff;color:var(--navy);border:2px solid var(--navy)" data-wallet="Google Wallet">${tr('t.gwallet')}</button></div></div>`, { label: `${p.first} ${p.last} card`, style: 'max-width:520px' });
      DU.$$('[data-wallet]', m.el).forEach((b) => b.addEventListener('click', () => DU.toast(`${p.first}’s card is ready for ${b.dataset.wallet}. (Real Wallet passes are switched on when the site goes live.)`)));
    }));
    window.scrollTo(0, 0);
  }

  function walletCard(p) {
    const C = d.cardCfg, ci = (d.cardP && d.cardP[p.id]) || {};
    return DU.walletCard(p, { cfg: C, photo: ci.photo, season: t(C.season) });
  }



  function bindOpen() { DU.$$('[data-open]').forEach((a) => a.addEventListener('click', (e) => { if (e.metaKey || e.ctrlKey) return; e.preventDefault(); history.pushState({ p: a.dataset.open }, '', `team.html?p=${encodeURIComponent(a.dataset.open)}`); open(a.dataset.open); })); }
  addEventListener('popstate', () => { const id = DU.param('p'); if (id) open(id); else { view = DU.param('view') === 'staff' ? 'staff' : 'all'; list(); } });

  if (DU.param('p')) open(DU.param('p')); else list();
  DU.layout({ active: 'team', v2: true });
})();
