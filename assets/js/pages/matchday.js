(function () {
  if (DU.soonPage && DU.soonPage()) return;
  const d = DU.store.get(), t = DU.t, esc = DU.esc;
  const m = d.matchday || {};
  const lines = (v) => String(t(v) || '').split('\n').map((x) => x.trim()).filter(Boolean);
  const ICON = {
    car: '<svg viewBox="0 0 24 24"><path d="M5 17h14M6 17l1.5-6h9L18 17M8 11l1-3h6l1 3"/><circle cx="8" cy="18" r="1.5"/><circle cx="16" cy="18" r="1.5"/></svg>',
    bag: '<svg viewBox="0 0 24 24"><path d="M6 8h12l-1 12H7L6 8zM9 8V6a3 3 0 016 0v2"/></svg>',
    tix: '<svg viewBox="0 0 24 24"><path d="M4 9h16v6a2 2 0 01-2 2H6a2 2 0 01-2-2V9zM4 9l2-4h12l2 4M12 9v8"/></svg>'
  };
  const nx = DU.nextFixture(d);
  const today = new Date(); today.setHours(0, 0, 0, 0);
  const home = DU.sortFx(d.fixtures.filter((f) => f.ha === 'Home' && f.status !== 'Full time' && DU.dt(f.date) >= today));
  const tl = lines(m.timeline).map((l) => { const [a, ...b] = l.split('|'); return [a.trim(), b.join('|').trim()]; });
  const bring = lines(m.bring);
  const box = (ic, h, body) => `<div class="mdg-box"><span class="mdg-ic">${ic}</span><h3>${h}</h3>${body}</div>`;
  DU.$('#main').innerHTML = `
    ${DU.titleHero(d, 'md.thT', DU.x('md.title', 'Matchday guide'), t(m.intro) ? `<p class="th-sub">${esc(t(m.intro))}</p>` : '', false, 'matchday')}
    <section class="mdg"><div class="v2-wrap mdg-in">
      <div class="mdg-venue">
        <div class="mdg-map" aria-hidden="true"><span class="mdg-pin">${esc(m.venue || 'Home field')}</span></div>
        <div class="mdg-vt"><span class="mdg-k">${DU.x('md.where', 'Where we play')}</span><h2>${esc(m.venue || 'Home field (TBA)')}</h2>${t(m.address) ? `<p>${esc(t(m.address))}</p>` : ''}
          ${m.map ? `<a class="v2-btn v2-btn-o" href="${esc(m.map)}" target="_blank" rel="noopener">${DU.x('md.maps', 'Open in maps')}</a>` : ''}</div>
      </div>
      <div class="mdg-grid">
        ${box(ICON.car, DU.x('md.park', 'Getting there and parking'), `<p>${esc(t(m.parking) || '')}</p>`)}
        ${box(ICON.bag, DU.x('md.bring', 'What to bring'), bring.length ? `<ul>${bring.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>` : '')}
        ${box(ICON.tix, DU.x('md.entry', 'Tickets and entry'), `<p>${esc(t(m.entry) || '')}</p>`)}
      </div>
      ${tl.length ? `<h2 class="mdg-h">${DU.x('md.day', 'On the day')}</h2><ol class="mdg-tl">${tl.map(([a, b]) => `<li class="${/^0/.test(a) ? 'ko' : ''}"><b>${esc(a)}</b><span>${esc(b)}</span></li>`).join('')}</ol>` : ''}
      ${home.length ? `<div class="mdg-wx" data-wx hidden></div>` : ''}
      ${home.length ? `<h2 class="mdg-h">${DU.x('md.next', 'Next home games')}</h2><ul class="mdg-games">${home.slice(0, 3).map((f) => `<li><span class="mdg-gd">${esc(DU.fmtDay(f.date))} · ${esc(DU.fmtTime(f.time))}</span><b>Dallas United vs ${esc(f.opp)}</b><span>${esc(f.venue || '')}</span>${DU.on('matchCentre', d) ? `<a class="v2-more" href="match-centre.html?id=${encodeURIComponent(f.id)}">${DU.tr('c.matchCentre')}</a>` : ''}</li>`).join('')}</ul>` : ''}
      <div class="mdg-watch"><div><h2>${DU.x('md.cant', 'Can’t make it?')}</h2><p>${esc(t(m.watch) || '')}</p></div>${DU.on('dutv', d) ? `<a class="v2-btn v2-btn-p" href="dutv.html">${DU.x('md.tv', 'Go to DU TV')}</a>` : ''}</div>
    </div></section>`;
  void nx;
  // kickoff forecast (Open-Meteo, free, no key): shows once the next home game is within 16 days
  (() => {
    const g = home[0], box = DU.$('[data-wx]'); if (!g || !box) return;
    const ko = DU.dt(g.date, g.time), days = (ko - Date.now()) / 864e5;
    const lat = parseFloat(m.lat), lon = parseFloat(m.lon);
    const show = (html) => { box.innerHTML = html; box.hidden = false; };
    const head = `<span class="mdg-k">${DU.x('md.wx', 'Kickoff forecast')} · ${esc(DU.fmtDay(g.date))} ${esc(DU.fmtTime(g.time))}</span>`;
    if (!isFinite(lat) || !isFinite(lon)) return;
    if (days > 15.5) { show(`${head}<p class="mdg-wxn">${DU.x('md.wxSoon', 'The forecast shows here about two weeks before kickoff.')}</p>`); return; }
    if (days < -0.2) return;
    const W = { 0: ['Clear', '☀'], 1: ['Mostly clear', '🌤'], 2: ['Partly cloudy', '⛅'], 3: ['Cloudy', '☁'], 45: ['Fog', '🌫'], 48: ['Fog', '🌫'], 51: ['Drizzle', '🌦'], 53: ['Drizzle', '🌦'], 55: ['Drizzle', '🌦'], 61: ['Light rain', '🌧'], 63: ['Rain', '🌧'], 65: ['Heavy rain', '🌧'], 71: ['Snow', '🌨'], 73: ['Snow', '🌨'], 75: ['Snow', '🌨'], 80: ['Showers', '🌦'], 81: ['Showers', '🌦'], 82: ['Heavy showers', '🌧'], 95: ['Thunderstorms', '⛈'], 96: ['Thunderstorms', '⛈'], 99: ['Thunderstorms', '⛈'] };
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&hourly=temperature_2m,precipitation_probability,weather_code,wind_speed_10m&temperature_unit=fahrenheit&wind_speed_unit=mph&timezone=America%2FChicago&forecast_days=16`;
    fetch(url).then((r) => r.json()).then((j) => {
      const want = `${g.date}T${String(g.time || '12:00').slice(0, 2)}:00`;
      const i = (j.hourly && j.hourly.time || []).indexOf(want); if (i < 0) return;
      const h = j.hourly, w = W[h.weather_code[i]] || ['', ''];
      show(`${head}<div class="mdg-wxr"><span class="mdg-wxi" aria-hidden="true">${w[1]}</span><b>${Math.round(h.temperature_2m[i])}°F</b><span>${esc(w[0])}</span><span>${DU.x('md.rain', 'Rain')} ${h.precipitation_probability[i] ?? 0}%</span><span>${DU.x('md.wind', 'Wind')} ${Math.round(h.wind_speed_10m[i])} mph</span></div>`);
    }).catch(() => {});
  })();
  DU.layout({ active: 'matches', v2: true });
})();
