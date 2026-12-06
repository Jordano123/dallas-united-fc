(function () {
  const d = DU.store.get(), t = DU.t, esc = DU.esc;
  const main = DU.$('#main');
  const H = (d.honours || []).filter((h) => h.visible !== false);
  const h = H.find((x) => x.id === DU.param('h')) || H[0];
  const C = d.honoursCfg || {};
  if (!h) { main.innerHTML = `${DU.titleHero(d, 'hon.thT', t(C.title) || 'Honours', '', false, 'honours')}`; DU.layout({ active: '', v2: true }); return; }
  const wins = (h.wins || []).slice().sort((a, b) => String(b.season).localeCompare(String(a.season)));
  let cur = wins.find((w) => w.season === DU.param('s')) || wins[0] || null;
  const name = t(h.name) || 'Honours';
  document.title = `${name} · Dallas United FC`;
  const paras = (txt) => String(txt || '').split(/\n\s*\n|\n/).map((x) => x.trim()).filter(Boolean).map((x) => `<p>${esc(x)}</p>`).join('');

  const body = () => (cur ? `<div class="v2-wrap hn-win">
      ${cur.img ? `<figure class="hn-pic">${DU.media(cur.img, `alt="${esc(name)} ${esc(cur.season)}"`)}</figure>` : ''}
      <div class="hn-txt"><span class="hn-k">${esc(cur.season)} · ${DU.x('hon.champ', 'Winners')}</span>${paras(t(cur.text)) || `<p>${esc(name)} ${esc(cur.season)}.</p>`}</div></div>`
    : `<div class="v2-wrap hn-empty">${DU.honIcon(h.ico, 'hn-eic')}<h2>${DU.x('hon.none', 'Not won yet')}</h2><p>${esc(t(C.empty) || 'Our first one is coming.')} ${DU.x('hon.noneX', 'Every title we win will be written here, season by season.')}</p><div class="hn-btns"><a class="v2-btn v2-btn-p" href="matches.html">${DU.x('hon.fix', 'See the fixtures')}</a><a class="v2-btn v2-btn-o" href="story.html">${DU.x('hon.story', 'Our story')}</a></div></div>`);

  main.innerHTML = `
  <section class="hn-top"><div class="v2-wrap">
    <span class="hn-ico">${DU.honIcon(h.ico, 'hn-ic')}</span>
    <h1 class="hn-h">${esc(name)}</h1><span class="hn-bar" aria-hidden="true"></span>
    <div class="hn-tabs" role="tablist" aria-label="${DU.x('hon.seasons', 'Seasons')}">${wins.length ? wins.map((w) => `<button type="button" role="tab" class="hn-tab" data-s="${esc(w.season)}" aria-selected="${w === cur}">${esc(w.season)}</button>`).join('') : `<span class="hn-tab hn-tab0">${DU.x('hon.zero', '0 titles so far')}</span>`}</div>
  </div></section>
  <section class="hn-body" data-hn-body>${body()}</section>
  ${H.length > 1 ? DU.honoursHTML({ ...d, honours: H }, { cls: 'hon-more' }) : ''}`;

  DU.$$('[data-s]').forEach((b) => b.addEventListener('click', () => {
    cur = wins.find((w) => w.season === b.dataset.s) || cur;
    DU.$$('[data-s]').forEach((x) => x.setAttribute('aria-selected', String(x === b)));
    DU.$('[data-hn-body]').innerHTML = body();
    history.replaceState(null, '', `honours.html?h=${encodeURIComponent(h.id)}&s=${encodeURIComponent(cur.season)}`);
  }));
  DU.$$('.hon-c').forEach((a) => { if (a.getAttribute('href') === `honours.html?h=${encodeURIComponent(h.id)}`) a.classList.add('is-cur'); });
  DU.bindHonours(main);
  DU.layout({ active: '', v2: true });
})();
