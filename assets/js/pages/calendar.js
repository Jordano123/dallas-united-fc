(function () {
  if (DU.soonPage && DU.soonPage()) return;
  const d = DU.store.get(), t = DU.t, esc = DU.esc;
  const TYPES = { Match: DU.x('cal.match', 'Match'), Tryout: DU.x('cal.tryout', 'Tryout'), Event: DU.x('cal.event', 'Event'), Volunteer: DU.x('cal.vol', 'Volunteer'), Community: DU.x('cal.com', 'Community'), Training: DU.x('cal.train', 'Training') };
  const items = [
    ...(DU.on('matches', d) ? d.fixtures.map((f) => ({ type: 'Match', date: f.date, time: f.time, mins: 120, title: DU.teams(f).join(' vs '), place: f.venue || '', note: DU.compName(f.comp), href: DU.on('matchCentre', d) ? `match-centre.html?id=${encodeURIComponent(f.id)}` : 'matches.html' })) : []),
    ...(DU.on('tryouts', d) ? (d.sessions || []).map((s) => ({ type: 'Tryout', date: s.date, time: s.time, mins: 180, title: DU.x('cal.tryT', 'Open tryout'), place: s.place || '', note: '', href: 'tryouts.html' })) : []),
    ...(d.calEvents || []).map((e) => ({ type: e.type || 'Event', date: e.date, time: e.time, mins: +e.mins || 120, title: t(e.title), place: e.place || '', note: t(e.note), href: e.type === 'Volunteer' && DU.on('volunteer', d) ? 'volunteer.html' : '' }))
  ].filter((x) => x.date && x.title).sort((a, b) => DU.dt(a.date, a.time) - DU.dt(b.date, b.time));
  const ev = (x) => DU.calEvent(`${x.title}${x.type === 'Match' ? '' : ' · Dallas United'}`, DU.dt(x.date, x.time), x.mins, x.place, x.note || '');
  const now = new Date(); now.setHours(0, 0, 0, 0);
  const firstUp = items.find((x) => DU.dt(x.date) >= now) || items[items.length - 1];
  let view = firstUp ? new Date(DU.dt(firstUp.date).getFullYear(), DU.dt(firstUp.date).getMonth(), 1) : new Date(now.getFullYear(), now.getMonth(), 1);
  let filt = 'All';
  const key = (dt) => `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, '0')}-${String(dt.getDate()).padStart(2, '0')}`;
  const types = ['All', ...Object.keys(TYPES).filter((k) => items.some((x) => x.type === k))];
  const shown = () => items.filter((x) => filt === 'All' || x.type === filt);
  const upcoming = items.filter((x) => DU.dt(x.date) >= now);
  DU.$('#main').innerHTML = `
    ${DU.titleHero(d, 'cal.thT', DU.x('cal.title', 'Club calendar'), `<p class="th-sub">${DU.x('cal.sub', 'Matches, tryouts, events and volunteer days in one place. Add them to your phone in one tap.')}</p>${upcoming.length ? `<a class="v2-btn v2-btn-p" href="${DU.icsHref(upcoming.map(ev))}" download="dallas-united-calendar.ics">${DU.x('cal.all', 'Add all to my phone')}</a>` : ''}`, false, 'calendar')}
    <section class="cal"><div class="v2-wrap">
      <div class="cal-top"><div class="cal-nav"><button type="button" class="v2-ic" data-m="-1" aria-label="${DU.x('cal.prev', 'Previous month')}">‹</button><h2 data-title></h2><button type="button" class="v2-ic" data-m="1" aria-label="${DU.x('cal.next', 'Next month')}">›</button></div>
        <div class="cal-f" role="tablist">${types.map((k) => `<button type="button" role="tab" data-f="${k}" aria-selected="${k === filt}"><i class="cal-dot ${k.toLowerCase()}"></i>${k === 'All' ? DU.x('cal.allT', 'All') : TYPES[k]}</button>`).join('')}</div></div>
      <div class="cal-grid" data-grid></div>
      <h3 class="cal-lh">${DU.x('cal.this', 'This month')}</h3><ul class="cal-list" data-list></ul>
    </div></section>`;
  const draw = () => {
    const y = view.getFullYear(), m = view.getMonth();
    DU.$('[data-title]').textContent = view.toLocaleDateString(DU.locale(), { month: 'long', year: 'numeric' });
    const start = (new Date(y, m, 1).getDay() + 6) % 7, days = new Date(y, m + 1, 0).getDate();
    const byDay = {}; shown().forEach((x) => { (byDay[x.date] = byDay[x.date] || []).push(x); });
    const dn = [...Array(7)].map((_, i) => new Date(2024, 0, 1 + i).toLocaleDateString(DU.locale(), { weekday: 'short' }));
    let cells = dn.map((n) => `<div class="cal-dn">${esc(n)}</div>`).join('') + '<div class="cal-e"></div>'.repeat(start);
    for (let i = 1; i <= days; i += 1) { const k = key(new Date(y, m, i)); const xs = byDay[k] || [];
      cells += `<div class="cal-d${k === key(now) ? ' today' : ''}${xs.length ? ' has' : ''}"><span class="cal-n">${i}</span>${xs.map((x) => `<a class="cal-chip ${x.type.toLowerCase()}" href="#e-${esc(k)}">${esc(x.type === 'Match' ? x.title.replace('Dallas United', 'DU') : x.title)}</a>`).join('')}</div>`; }
    DU.$('[data-grid]').innerHTML = cells;
    const list = shown().filter((x) => { const dt = DU.dt(x.date); return dt.getFullYear() === y && dt.getMonth() === m; });
    DU.$('[data-list]').innerHTML = list.length ? list.map((x) => `<li class="cal-it" id="e-${esc(x.date)}"><span class="cal-when"><b>${esc(DU.dt(x.date).getDate())}</b><small>${esc(DU.dt(x.date).toLocaleDateString(DU.locale(), { weekday: 'short', month: 'short' }))}</small></span>
      <span class="cal-what"><span class="cal-tag ${x.type.toLowerCase()}">${esc(TYPES[x.type] || x.type)}</span><b>${x.href ? `<a href="${esc(x.href)}">${esc(x.title)}</a>` : esc(x.title)}</b><small>${esc(DU.fmtTime(x.time))}${x.place ? ` · ${esc(x.place)}` : ''}${x.note ? ` · ${esc(x.note)}` : ''}</small></span>
      ${DU.calButton(ev(x), DU.x('cal.add', 'Add'), 'v2-btn v2-btn-o cal-add')}</li>`).join('') : `<li class="cal-none">${DU.x('cal.none', 'Nothing on this month yet.')}</li>`;
  };
  DU.$('.cal').addEventListener('click', (e) => {
    const mb = e.target.closest('[data-m]'); if (mb) { view = new Date(view.getFullYear(), view.getMonth() + Number(mb.dataset.m), 1); draw(); }
    const fb = e.target.closest('[data-f]'); if (fb) { filt = fb.dataset.f; DU.$$('[data-f]').forEach((b) => b.setAttribute('aria-selected', String(b === fb))); draw(); }
  });
  draw();
  DU.layout({ active: 'matches', v2: true });
})();
